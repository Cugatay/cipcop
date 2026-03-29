import { BASE_URL } from "./";
import cdmExample from "../cdm-example.json";

interface SpaceTrackCDMResponse {
  CDM_ID: string;
  CREATED?: Date | string | null;
  EMERGENCY_REPORTABLE?: string | null;
  TCA?: Date | string | null;
  MIN_RNG?: string | null;
  PC?: string | null;
  SAT_1_ID?: string | null;
  SAT_1_NAME?: string | null;
  SAT1_OBJECT_TYPE?: string | null;
  SAT1_RCS?: string | null;
  SAT_1_EXCL_VOL?: string | null;
  SAT_2_ID?: string | null;
  SAT_2_NAME?: string | null;
  SAT2_OBJECT_TYPE?: string | null;
  SAT2_RCS?: string | null;
  SAT_2_EXCL_VOL?: string | null;
}

export default async function getCDMs(loginCookie: string) {
  const cdms =
    // (
    //   (await (
    //     await fetch(
    //       `${BASE_URL}/basicspacedata/query/class/cdm_public/format/json`,
    //       {
    //         headers: { Cookie: loginCookie },
    //       },
    //     )
    //   ).json()) as SpaceTrackCDMResponse[]
    // )
      (cdmExample as SpaceTrackCDMResponse[])
      .filter((_, idx) => idx % 2 === 0) // TODO: User'ların satellite id'lerini de ekle buranın sonuna

  return cdms;

}
