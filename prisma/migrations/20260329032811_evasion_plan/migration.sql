-- CreateTable
CREATE TABLE "EvasionPlan" (
    "id" TEXT NOT NULL PRIMARY KEY,
    "maneuverEpoch" DATETIME NOT NULL,
    "thrustDirection" TEXT NOT NULL,
    "requiredDeltaV_m_s" REAL NOT NULL,
    "newExpectedMissDistance_km" REAL NOT NULL,
    "collisionGroupId" TEXT NOT NULL,
    CONSTRAINT "EvasionPlan_collisionGroupId_fkey" FOREIGN KEY ("collisionGroupId") REFERENCES "CollisionGroup" ("id") ON DELETE CASCADE ON UPDATE CASCADE
);

-- CreateIndex
CREATE UNIQUE INDEX "EvasionPlan_collisionGroupId_key" ON "EvasionPlan"("collisionGroupId");
