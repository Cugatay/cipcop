/*
  Warnings:

  - You are about to drop the column `requiredDeltaV_m_s` on the `EvasionPlan` table. All the data in the column will be lost.
  - Added the required column `requiredDeltaVMS` to the `EvasionPlan` table without a default value. This is not possible if the table is not empty.

*/
-- RedefineTables
PRAGMA defer_foreign_keys=ON;
PRAGMA foreign_keys=OFF;
CREATE TABLE "new_EvasionPlan" (
    "id" TEXT NOT NULL PRIMARY KEY,
    "maneuverEpoch" DATETIME NOT NULL,
    "thrustDirection" TEXT NOT NULL,
    "requiredDeltaVMS" REAL NOT NULL,
    "newExpectedMissDistance_km" REAL NOT NULL,
    "collisionGroupId" TEXT NOT NULL,
    CONSTRAINT "EvasionPlan_collisionGroupId_fkey" FOREIGN KEY ("collisionGroupId") REFERENCES "CollisionGroup" ("id") ON DELETE CASCADE ON UPDATE CASCADE
);
INSERT INTO "new_EvasionPlan" ("collisionGroupId", "id", "maneuverEpoch", "newExpectedMissDistance_km", "thrustDirection") SELECT "collisionGroupId", "id", "maneuverEpoch", "newExpectedMissDistance_km", "thrustDirection" FROM "EvasionPlan";
DROP TABLE "EvasionPlan";
ALTER TABLE "new_EvasionPlan" RENAME TO "EvasionPlan";
CREATE UNIQUE INDEX "EvasionPlan_collisionGroupId_key" ON "EvasionPlan"("collisionGroupId");
PRAGMA foreign_keys=ON;
PRAGMA defer_foreign_keys=OFF;
