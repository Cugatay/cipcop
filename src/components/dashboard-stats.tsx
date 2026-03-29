"use client";

import { Satellite, AlertTriangle, Globe, Shield } from "lucide-react";

interface DashboardStatsProps {
  satelliteCount: number;
  collisionGroupCount: number;
  totalSatelliteCount: number;
}

export function DashboardStats({
  satelliteCount,
  collisionGroupCount,
  totalSatelliteCount,
}: DashboardStatsProps) {
  const hasAlerts = collisionGroupCount > 0;

  return (
    <div className="flex justify-center">
      <div className="flex gap-6">
        <div className="group border-border/50 from-card to-card/80 relative overflow-hidden rounded-2xl border bg-gradient-to-br p-6 shadow-lg transition-all hover:scale-[1.02] hover:shadow-xl">
          <div className="bg-primary/5 absolute inset-0 opacity-0 transition-opacity group-hover:opacity-100" />
          <div className="relative flex items-center gap-4">
            <div className="bg-primary/10 flex h-14 w-14 items-center justify-center rounded-xl">
              <Satellite className="text-primary h-7 w-7" />
            </div>
            <div>
              <p className="text-primary text-4xl font-bold">
                {satelliteCount}
              </p>
              <p className="text-muted-foreground text-sm font-medium">
                My Satellites
              </p>
            </div>
          </div>
        </div>

        <div
          className={`group border-border/50 relative overflow-hidden rounded-2xl border bg-gradient-to-br p-6 shadow-lg transition-all hover:scale-[1.02] hover:shadow-xl ${
            hasAlerts
              ? "from-destructive/20 to-destructive/5 animate-pulse"
              : "from-success/20 to-success/5"
          }`}
        >
          <div
            className={`absolute inset-0 opacity-0 transition-opacity group-hover:opacity-100 ${
              hasAlerts ? "bg-destructive/10" : "bg-success/10"
            }`}
          />
          <div className="relative flex items-center gap-4">
            <div
              className={`flex h-14 w-14 items-center justify-center rounded-xl ${
                hasAlerts ? "bg-destructive/10" : "bg-success/10"
              }`}
            >
              {hasAlerts ? (
                <AlertTriangle className="text-destructive h-7 w-7" />
              ) : (
                <Shield className="text-success h-7 w-7" />
              )}
            </div>
            <div>
              <p
                className={`text-4xl font-bold ${hasAlerts ? "text-destructive" : "text-success"}`}
              >
                {collisionGroupCount}
              </p>
              <p className="text-muted-foreground text-sm font-medium">
                {hasAlerts ? "Critical Alerts" : "All Clear"}
              </p>
            </div>
          </div>
        </div>

        <div className="group border-border/50 from-card to-card/80 relative overflow-hidden rounded-2xl border bg-gradient-to-br p-6 shadow-lg transition-all hover:scale-[1.02] hover:shadow-xl">
          <div className="bg-primary/5 absolute inset-0 opacity-0 transition-opacity group-hover:opacity-100" />
          <div className="relative flex items-center gap-4">
            <div className="bg-secondary flex h-14 w-14 items-center justify-center rounded-xl">
              <Globe className="text-muted-foreground h-7 w-7" />
            </div>
            <div>
              <p className="text-foreground text-4xl font-bold">
                {totalSatelliteCount}
              </p>
              <p className="text-muted-foreground text-sm font-medium">
                System Total
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
