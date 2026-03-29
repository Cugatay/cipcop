-- CreateTable
CREATE TABLE "User" (
    "id" TEXT NOT NULL PRIMARY KEY,
    "name" TEXT NOT NULL,
    "email" TEXT NOT NULL
);

-- CreateTable
CREATE TABLE "Satellite" (
    "noradId" INTEGER NOT NULL PRIMARY KEY AUTOINCREMENT,
    "name" TEXT NOT NULL,
    "type" TEXT NOT NULL,
    "tle0" TEXT NOT NULL,
    "tle1" TEXT NOT NULL,
    "tle2" TEXT NOT NULL,
    "createdAt" DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" DATETIME NOT NULL
);

-- CreateTable
CREATE TABLE "CDM" (
    "id" TEXT NOT NULL PRIMARY KEY,
    "name" TEXT NOT NULL,
    "email" TEXT NOT NULL,
    "minRange" INTEGER NOT NULL,
    "tca" DATETIME NOT NULL,
    "risk" REAL NOT NULL,
    "sourceCreatedAt" DATETIME NOT NULL,
    "collisionGroupId" TEXT NOT NULL,
    CONSTRAINT "CDM_collisionGroupId_fkey" FOREIGN KEY ("collisionGroupId") REFERENCES "CollisionGroup" ("id") ON DELETE RESTRICT ON UPDATE CASCADE
);

-- CreateTable
CREATE TABLE "CollisionGroup" (
    "id" TEXT NOT NULL PRIMARY KEY,
    "aiRiskAssessment" REAL NOT NULL,
    "createdAt" DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "tca" DATETIME NOT NULL
);

-- CreateTable
CREATE TABLE "_SatelliteToUser" (
    "A" INTEGER NOT NULL,
    "B" TEXT NOT NULL,
    CONSTRAINT "_SatelliteToUser_A_fkey" FOREIGN KEY ("A") REFERENCES "Satellite" ("noradId") ON DELETE CASCADE ON UPDATE CASCADE,
    CONSTRAINT "_SatelliteToUser_B_fkey" FOREIGN KEY ("B") REFERENCES "User" ("id") ON DELETE CASCADE ON UPDATE CASCADE
);

-- CreateTable
CREATE TABLE "_CollisionGroupToSatellite" (
    "A" TEXT NOT NULL,
    "B" INTEGER NOT NULL,
    CONSTRAINT "_CollisionGroupToSatellite_A_fkey" FOREIGN KEY ("A") REFERENCES "CollisionGroup" ("id") ON DELETE CASCADE ON UPDATE CASCADE,
    CONSTRAINT "_CollisionGroupToSatellite_B_fkey" FOREIGN KEY ("B") REFERENCES "Satellite" ("noradId") ON DELETE CASCADE ON UPDATE CASCADE
);

-- CreateIndex
CREATE UNIQUE INDEX "User_email_key" ON "User"("email");

-- CreateIndex
CREATE UNIQUE INDEX "CDM_email_key" ON "CDM"("email");

-- CreateIndex
CREATE UNIQUE INDEX "_SatelliteToUser_AB_unique" ON "_SatelliteToUser"("A", "B");

-- CreateIndex
CREATE INDEX "_SatelliteToUser_B_index" ON "_SatelliteToUser"("B");

-- CreateIndex
CREATE UNIQUE INDEX "_CollisionGroupToSatellite_AB_unique" ON "_CollisionGroupToSatellite"("A", "B");

-- CreateIndex
CREATE INDEX "_CollisionGroupToSatellite_B_index" ON "_CollisionGroupToSatellite"("B");
