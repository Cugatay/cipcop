"use client";

import Link from "next/link";
import { AlertTriangle, Clock, Target, Shield } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";

interface CDM {
  id: string;
  minRange: number;
  tca: Date;
  risk: number;
  sourceCreatedAt: Date;
}

interface Satellite {
  noradId: number;
  name: string;
}

interface CollisionGroup {
  id: string;
  riskProbability: number;
  isCollision: boolean;
  createdAt: Date;
  tca: Date;
  cdms: CDM[];
  satellites: Satellite[];
}

interface CollisionAlertPanelProps {
  collisionGroups: CollisionGroup[];
}

function formatTimeUntil(date: Date): string {
  const now = new Date();
  const target = new Date(date);
  const diff = target.getTime() - now.getTime();

  if (diff < 0) return "Past";

  const days = Math.floor(diff / (1000 * 60 * 60 * 24));
  const hours = Math.floor((diff % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
  const minutes = Math.floor((diff % (1000 * 60 * 60)) / (1000 * 60));

  if (days > 0) return `${days}d ${hours}h`;
  if (hours > 0) return `${hours}h ${minutes}m`;
  return `${minutes}m`;
}

function getRiskColor(isCollision: boolean): string {
  return isCollision ? "text-destructive" : "text-warning";
}

function getRiskBgColor(isCollision: boolean): string {
  return isCollision ? "bg-destructive/10" : "bg-warning/10";
}

function getRiskCategory(isCollision: boolean): string {
  return isCollision ? "CRITICAL" : "WARNING";
}

export function CollisionAlertPanel({
  collisionGroups,
}: CollisionAlertPanelProps) {
  const sortedGroups = [...collisionGroups].sort((a, b) => {
    if (a.isCollision && !b.isCollision) return -1;
    if (!a.isCollision && b.isCollision) return 1;
    return b.riskProbability - a.riskProbability;
  });

  const activeCount = sortedGroups.filter(
    (g) => g.isCollision || g.riskProbability > 0.5,
  ).length;

  return (
    <Card className="border-border bg-card h-full">
      <CardHeader className="pb-3">
        <CardTitle className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <AlertTriangle className="text-warning h-5 w-5" />
            <span>Collision Alerts</span>
          </div>
          <span className="bg-destructive/20 text-destructive rounded-full px-2 py-0.5 text-xs font-normal">
            {activeCount} Active
          </span>
        </CardTitle>
      </CardHeader>
      <CardContent
        className="space-y-3 overflow-y-auto"
        style={{ maxHeight: "calc(100% - 60px)" }}
      >
        {sortedGroups.length === 0 ? (
          <div className="text-muted-foreground flex h-32 items-center justify-center">
            <div className="text-center">
              <Shield className="mx-auto h-8 w-8 opacity-50" />
              <p className="mt-2 text-sm">No collision alerts</p>
            </div>
          </div>
        ) : (
          sortedGroups.map((group) => {
            const isCritical = group.isCollision;
            const primaryCdm = group.cdms[0];

            return (
              <Link
                key={group.id}
                href={`/collision/${group.id}`}
                className={`hover:bg-secondary/50 block w-full rounded-lg border p-3 text-left transition-all ${getRiskBgColor(group.isCollision)} ${isCritical ? "animate-pulse" : ""}`}
              >
                <div className="flex items-start justify-between">
                  <div className="space-y-1">
                    <div className="flex items-center gap-2">
                      <span
                        className={`text-xs font-bold uppercase ${getRiskColor(group.isCollision)}`}
                      >
                        {getRiskCategory(group.isCollision)}
                      </span>
                      <span className="text-muted-foreground text-xs">
                        {group.id.slice(0, 8).toUpperCase()}
                      </span>
                    </div>
                    <p className="text-foreground font-medium">
                      {group.satellites.map((s) => s.name).join(" + ")}
                    </p>
                  </div>
                  <div className="text-right">
                    <div
                      className={`text-2xl font-bold ${getRiskColor(group.isCollision)}`}
                    >
                      {(group.riskProbability * 100).toFixed(1)}
                    </div>
                    <p className="text-muted-foreground text-xs">Risk %</p>
                  </div>
                </div>

                <div className="mt-3 grid grid-cols-3 gap-2 text-xs">
                  <div className="text-muted-foreground flex items-center gap-1">
                    <Clock className="h-3 w-3" />
                    <span>TCA: {formatTimeUntil(group.tca)}</span>
                  </div>
                  {primaryCdm && (
                    <div className="text-muted-foreground flex items-center gap-1">
                      <Target className="h-3 w-3" />
                      <span>{primaryCdm.minRange}m</span>
                    </div>
                  )}
                  <div className="text-muted-foreground flex items-center gap-1">
                    <AlertTriangle className="h-3 w-3" />
                    <span>{group.cdms.length} CDM</span>
                  </div>
                </div>

                <div className="mt-3">
                  <div className="flex items-center justify-between text-xs">
                    <span className="text-muted-foreground">
                      Risk Probability
                    </span>
                    <span className="text-primary font-medium">
                      {(group.riskProbability * 100).toFixed(1)}%
                    </span>
                  </div>
                  <Progress
                    value={group.riskProbability * 100}
                    className="mt-1 h-1.5"
                  />
                </div>
              </Link>
            );
          })
        )}
      </CardContent>
    </Card>
  );
}
