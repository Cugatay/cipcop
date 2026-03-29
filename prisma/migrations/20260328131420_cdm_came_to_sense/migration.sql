/*
  Warnings:

  - You are about to drop the column `email` on the `CDM` table. All the data in the column will be lost.
  - You are about to drop the column `name` on the `CDM` table. All the data in the column will be lost.

*/
-- RedefineTables
PRAGMA defer_foreign_keys=ON;
PRAGMA foreign_keys=OFF;
CREATE TABLE "new_CDM" (
    "id" TEXT NOT NULL PRIMARY KEY,
    "minRange" INTEGER NOT NULL,
    "tca" DATETIME NOT NULL,
    "risk" REAL NOT NULL,
    "sourceCreatedAt" DATETIME NOT NULL,
    "collisionGroupId" TEXT NOT NULL,
    CONSTRAINT "CDM_collisionGroupId_fkey" FOREIGN KEY ("collisionGroupId") REFERENCES "CollisionGroup" ("id") ON DELETE RESTRICT ON UPDATE CASCADE
);
INSERT INTO "new_CDM" ("collisionGroupId", "id", "minRange", "risk", "sourceCreatedAt", "tca") SELECT "collisionGroupId", "id", "minRange", "risk", "sourceCreatedAt", "tca" FROM "CDM";
DROP TABLE "CDM";
ALTER TABLE "new_CDM" RENAME TO "CDM";
PRAGMA foreign_keys=ON;
PRAGMA defer_foreign_keys=OFF;
