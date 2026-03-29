/*
  Warnings:

  - You are about to drop the column `aiRiskAssessment` on the `CollisionGroup` table. All the data in the column will be lost.
  - Added the required column `isCollision` to the `CollisionGroup` table without a default value. This is not possible if the table is not empty.
  - Added the required column `riskProbability` to the `CollisionGroup` table without a default value. This is not possible if the table is not empty.

*/
-- RedefineTables
PRAGMA defer_foreign_keys=ON;
PRAGMA foreign_keys=OFF;
CREATE TABLE "new_CollisionGroup" (
    "id" TEXT NOT NULL PRIMARY KEY,
    "riskProbability" REAL NOT NULL,
    "isCollision" BOOLEAN NOT NULL,
    "createdAt" DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "tca" DATETIME NOT NULL
);
INSERT INTO "new_CollisionGroup" ("createdAt", "id", "tca") SELECT "createdAt", "id", "tca" FROM "CollisionGroup";
DROP TABLE "CollisionGroup";
ALTER TABLE "new_CollisionGroup" RENAME TO "CollisionGroup";
PRAGMA foreign_keys=ON;
PRAGMA defer_foreign_keys=OFF;
