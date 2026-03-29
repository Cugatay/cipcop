import { db } from "@/server/db";
import runner from "./runner";

export const BASE_URL = "https://www.space-track.org";

const EIGHT_HOURS_MS = 8 * 60 * 60 * 1000;
const SYS_INFO_KEY = "global-sync";
const RETRY_DELAY_MS = 5 * 60 * 1000;

function sleep(ms: number) {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

function formatDuration(ms: number) {
  const totalSeconds = Math.max(0, Math.floor(ms / 1000));
  const hours = Math.floor(totalSeconds / 3600);
  const minutes = Math.floor((totalSeconds % 3600) / 60);
  const seconds = totalSeconds % 60;

  const parts = [`${hours} saat`, `${minutes} dakika`, `${seconds} saniye`];

  return parts.join(" ");
}

async function getRemainingTimeUntilNextRun() {
  const sysInfo = await db.sysInfo.findFirst({
    orderBy: { key: "asc" },
    select: { lastSuccessfulUpdate: true },
  });

  if (!sysInfo) {
    return 0;
  }

  const nextRunAt = sysInfo.lastSuccessfulUpdate.getTime() + EIGHT_HOURS_MS;
  return Math.max(0, nextRunAt - Date.now());
}

async function runCronLoop() {
  while (true) {
    const waitMs = await getRemainingTimeUntilNextRun();

    if (waitMs > 0) {
      console.log(
        `Son başarılı güncellemeden sonra 8 saat dolmadı. ${formatDuration(waitMs)} sonra tekrar denenecek.`,
      );
      await sleep(waitMs);
    }

    try {
      await runner();

      const completedAt = new Date();
      await db.$transaction(async (tx) => {
        const existingSysInfo = await tx.sysInfo.findFirst({
          orderBy: { key: "asc" },
          select: { key: true },
        });

        if (existingSysInfo) {
          await tx.sysInfo.update({
            where: { key: existingSysInfo.key },
            data: { lastSuccessfulUpdate: completedAt },
          });
          return;
        }

        await tx.sysInfo.create({
          data: {
            key: SYS_INFO_KEY,
            lastSuccessfulUpdate: completedAt,
          },
        });
      });

      console.log("Sync başarılı. Sonraki çalışma 8 saat sonra planlandı.");
    } catch (error) {
      console.error("Sync sırasında hata oluştu:", error);
      console.log(
        `Sonraki deneme için ${formatDuration(RETRY_DELAY_MS)} beklenecek.`,
      );
      await sleep(RETRY_DELAY_MS);
    }
  }
}

// void main();

runCronLoop().catch(async (error) => {
  console.error("Cronjob başlatılırken beklenmeyen bir hata oluştu:", error);
  await db.$disconnect();
  process.exit(1);
});
