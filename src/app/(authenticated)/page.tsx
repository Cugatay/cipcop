"use client";

import dynamic from "next/dynamic";
import { apiReact } from "@/trpc/react";
import { DashboardStats } from "@/components/dashboard-stats";
import { CollisionAlertPanel } from "@/components/collision-alert-panel";
import { DashboardHeader } from "@/components/dashboard-header";
import { SatelliteList } from "@/components/satellite-list";

const SatelliteGlobe = dynamic(
  () =>
    import("@/components/satellite-globe").then((mod) => ({
      default: mod.SatelliteGlobe,
    })),
  {
    ssr: false,
    loading: () => (
      <div className="flex h-full items-center justify-center">
        <div className="text-center">
          <div className="border-primary mx-auto h-8 w-8 animate-spin rounded-full border-2 border-t-transparent" />
          <p className="text-muted-foreground mt-2 text-sm">
            Loading 3D Visualization...
          </p>
        </div>
      </div>
    ),
  },
);

export default function DashboardPage() {
  const { data, isLoading, error } = apiReact.user.getDashboard.useQuery();

  if (isLoading) {
    return (
      <div className="bg-background flex h-screen items-center justify-center">
        <div className="text-center">
          <div className="border-primary mx-auto h-8 w-8 animate-spin rounded-full border-2 border-t-transparent" />
          <p className="text-muted-foreground mt-2 text-sm">
            Loading dashboard...
          </p>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="bg-background flex h-screen items-center justify-center">
        <div className="text-destructive text-center">
          <p>Error loading dashboard</p>
          <p className="text-muted-foreground text-sm">{error.message}</p>
        </div>
      </div>
    );
  }

  if (!data) {
    return (
      <div className="bg-background flex h-screen items-center justify-center">
        <p className="text-muted-foreground">No data available</p>
      </div>
    );
  }

  const collisionGroupsWithCollision = data.collisionGroups.filter(
    (cg) => cg.isCollision,
  );

  return (
    <div className="bg-background min-h-screen">
      <DashboardHeader
        satelliteCount={data.satellites.length}
        alertCount={collisionGroupsWithCollision.length}
      />
      <main className="p-6">
        <div className="flex flex-col gap-6">
          <DashboardStats
            satelliteCount={data.satellites.length}
            collisionGroupCount={collisionGroupsWithCollision.length}
            totalSatelliteCount={data.totalSatelliteCount}
          />

          <div className="grid flex-1 grid-cols-1 gap-6 lg:grid-cols-12">
            <div className="lg:col-span-5">
              <div className="border-border bg-card h-[450px] overflow-hidden rounded-xl border">
                <SatelliteGlobe
                  satellites={data.satellites}
                  collisionGroups={data.collisionGroups}
                />
              </div>
            </div>

            <div className="lg:col-span-7">
              <div className="h-[450px]">
                <CollisionAlertPanel collisionGroups={data.collisionGroups} />
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
            <div className="lg:col-span-12">
              <SatelliteList satellites={data.satellites} />
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}
