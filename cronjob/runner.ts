import { calculate_collision_risk } from "satellite_wasm";
import getCDMs from "./getCDMs";
import { getSpaceTrackCookie } from "./getSpaceTrackCookie";
import getSatellites from "./getSatellites";
import { db } from "@/server/db";

// interface PredictionResult {
//   riskProbability: number;
//   isCollision: boolean;
//   success: boolean;
//   errorMessage: string | null;
// }

interface PredictionResult {
  riskProbability: number;
  isCollision: boolean;
  success: boolean;
  errorMessage: string | null;
  evasionPlan?: {
    // Rust'tan gelecek olan yeni obje
    maneuverEpoch: string;
    thrustDirection: string;
    requiredDeltaVMS: number;
    newExpectedMissDistanceKm: number;
  };
}

export default async function runner() {
  const loginCookie = await getSpaceTrackCookie();

  const newSatelliteIds = new Set<number>();
  const collisionGroups: Record<
    string, // SAT_1_ID:SAT_2_ID
    Array<{
      minRange: number;
      tca: Date;
      risk: number;
      sourceCreatedAt: Date;
    }>
  > = {};

  (await getCDMs(loginCookie)).map(
    ({ SAT_1_ID, SAT_2_ID, MIN_RNG, TCA, PC, CREATED }) => {
      if (!SAT_1_ID || !SAT_2_ID || !MIN_RNG || !TCA || !PC || !CREATED) return;

      newSatelliteIds.add(Number(SAT_1_ID));
      newSatelliteIds.add(Number(SAT_2_ID));

      const collisionGroupKey = `${SAT_1_ID}:${SAT_2_ID}`;
      collisionGroups[collisionGroupKey] ??= [];

      collisionGroups[collisionGroupKey].push({
        minRange: parseFloat(MIN_RNG) * 1000,
        tca: new Date(TCA),
        risk: PC === "0" ? -30 : Math.log10(parseFloat(PC)),
        sourceCreatedAt: new Date(CREATED),
      });
    },
  );

  const collisionDBOperations = [];
  let predictedRisky = 0;
  let skipped = 0;
  const riskyPredictions: PredictionResult[] = [];

  const newSatellites = await getSatellites(loginCookie);

  const validSatellites = newSatellites.filter(
    ({
      NORAD_CAT_ID,
      OBJECT_NAME,
      OBJECT_TYPE,
      TLE_LINE0,
      TLE_LINE1,
      TLE_LINE2,
    }) => {
      return (
        NORAD_CAT_ID &&
        OBJECT_NAME &&
        OBJECT_TYPE &&
        TLE_LINE0 &&
        TLE_LINE1 &&
        TLE_LINE2
      );
    },
  );

  await db.cDM.deleteMany({});
  await db.collisionGroup.deleteMany({});

  const satelliteUpserts = validSatellites.map((sat) =>
    db.satellite.upsert({
      where: { noradId: Number(sat.NORAD_CAT_ID) },
      update: {
        name: sat.OBJECT_NAME!,
        type: sat.OBJECT_TYPE!,
        tle0: sat.TLE_LINE0!,
        tle1: sat.TLE_LINE1!,
        tle2: sat.TLE_LINE2!,
      },
      create: {
        noradId: Number(sat.NORAD_CAT_ID),
        name: sat.OBJECT_NAME!,
        type: sat.OBJECT_TYPE!,
        tle0: sat.TLE_LINE0!,
        tle1: sat.TLE_LINE1!,
        tle2: sat.TLE_LINE2!,
      },
    }),
  );

  await db.$transaction(satelliteUpserts);

  for (const [key, cdms] of Object.entries(collisionGroups)) {
    if (cdms.length < 2) continue;

    const groupTca = cdms[cdms.length - 1]!.tca;
    if (groupTca.getTime() < Date.now()) {
      skipped++; // Pas geçilenler istatistiğine dahil ediyoruz
      continue; //WASM'ı hiç yormadan doğrudan sonraki gruba geç
    }

    const [sat1Id, sat2Id] = key.split(":");
    const sat1 = newSatellites.find((sat) => sat.NORAD_CAT_ID === sat1Id);
    const sat2 = newSatellites.find((sat) => sat.NORAD_CAT_ID === sat2Id);

    if (
      !sat1?.TLE_LINE1 ||
      !sat2?.TLE_LINE1 ||
      !sat1?.TLE_LINE2 ||
      !sat2?.TLE_LINE2
    )
      throw new Error("TLE verileri alınamadı");

    // console.log(`--- Çarpışma inceleniyor ${sat1.NORAD_CAT_ID}, ${sat2.NORAD_CAT_ID} ---`);
    // console.log(cdms)

    const cdmsForWasm = cdms.map((cdm) => ({
      ...cdm,
      tca: cdm.tca.toISOString(),
      sourceCreatedAt: cdm.sourceCreatedAt.toISOString(),
    }));
    const prediction = calculate_collision_risk(
      cdmsForWasm,
      sanitizeTle(sat1.TLE_LINE1),
      sanitizeTle(sat1.TLE_LINE2),
      sanitizeTle(sat2.TLE_LINE1),
      sanitizeTle(sat2.TLE_LINE2),
    ) as PredictionResult;
    if (!prediction.success) {
      skipped++;
      continue;
    }
    if (prediction.isCollision) {
      predictedRisky++;
      riskyPredictions.push(prediction);
      console.log("00000000000000000000000000000000risky");
      console.log(prediction);
    }

    // console.log(`Çarpışma riski ${prediction.riskProbability}, Çarpışma algılandı ${prediction.isCollision}`);
    // console.log('=================')
    // await new Promise(resolve => setTimeout(resolve, 100));

    const operation = db.collisionGroup.create({
      data: {
        riskProbability: prediction.riskProbability,
        isCollision: prediction.isCollision,
        tca: groupTca,
        // İlişkili uyduları bağlıyoruz (Veritabanında önceden var olduklarını varsayıyoruz)
        satellites: {
          connect: [
            { noradId: parseInt(sat1.NORAD_CAT_ID) },
            { noradId: parseInt(sat2.NORAD_CAT_ID) },
          ],
        },
        EvasionPlan: prediction.evasionPlan
          ? {
              create: {
                maneuverEpoch: prediction.evasionPlan.maneuverEpoch,
                thrustDirection: prediction.evasionPlan.thrustDirection,
                requiredDeltaVMS: prediction.evasionPlan.requiredDeltaVMS,
                newExpectedMissDistanceKm:
                  prediction.evasionPlan.newExpectedMissDistanceKm,
              },
            }
          : {},
        // İç içe yazma ile bu gruba ait tüm CDM'leri tek hamlede yaratıyoruz
        cdms: {
          create: cdms.map((cdm) => ({
            minRange: Math.round(cdm.minRange), // Şemanda Int olduğu için yuvarlıyoruz
            tca: cdm.tca,
            risk: cdm.risk,
            sourceCreatedAt: cdm.sourceCreatedAt,
          })),
        },
      },
    });

    collisionDBOperations.push(operation);
  }

  setTimeout(() => {
    console.log(
      `Satellite'ler ${newSatellites.length} tane. Operasyonlar ${collisionDBOperations.length} tane, ${predictedRisky} riskli, ${skipped} pas geçildi.`,
    );
    console.log(riskyPredictions);
  }, 2000);

  // await db.collisionGroup.deleteMany({});
  // await db.cDM.deleteMany({});

  await db.$transaction(collisionDBOperations);

  // Bütün CDM'leri çek
  // CDM array'inin sadece index'i çift sayı olanlarını bırak (filter with idx)
  // CDM'lerin satellite 1 ve 2 index'lerini map'leyip bir array'e koy, sonra Set ile unique hale getir
  // Bütün satellite id'lerini `,` ile trimleyip GP endpoint'inden bütün uyduların son value'larını al. createOrUpdate yap database'de
  // ML endpointi oluştur rust ile ulaşılan
  // Database'deki eski CDM'leri ve CollisionGroup'ları sil
  //
}

const sanitizeTle = (line: string) => {
  const cleanLine = line.replace(/\r|\n/g, "").padEnd(69, " ").substring(0, 69);
  const idSegment = cleanLine.substring(2, 7);
  const fixedId = idSegment.replace(/ /g, "0");
  return cleanLine.substring(0, 2) + fixedId + cleanLine.substring(7);
};
