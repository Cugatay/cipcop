"use client";

import { useState } from "react";
import {
  Satellite,
  Orbit,
  ChevronDown,
  ChevronRight,
  AlertTriangle,
  CheckCircle,
} from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

interface CDM {
  id: string;
  minRange: number;
  tca: Date;
  risk: number;
  sourceCreatedAt: Date;
}

interface CollisionGroup {
  id: string;
  riskProbability: number;
  isCollision: boolean;
  createdAt: Date;
  tca: Date;
  cdms: CDM[];
}

interface SatelliteWithCollisions {
  noradId: number;
  name: string;
  type: string;
  tle0: string;
  tle1: string;
  tle2: string;
  createdAt: Date;
  updatedAt: Date;
  CollisionGroups: CollisionGroup[];
}

interface SatelliteListProps {
  satellites: SatelliteWithCollisions[];
}

function formatDate(date: Date): string {
  return new Date(date).toLocaleDateString("tr-TR", {
    year: "numeric",
    month: "short",
    day: "numeric",
  });
}

export function SatelliteList({ satellites }: SatelliteListProps) {
  const [expandedId, setExpandedId] = useState<number | null>(null);

  return (
    <Card className="border-border bg-card">
      <CardHeader className="pb-3">
        <CardTitle className="flex items-center gap-2">
          <Satellite className="text-primary h-5 w-5" />
          My Satellites
        </CardTitle>
      </CardHeader>
      <CardContent className="max-h-[300px] overflow-y-auto">
        {satellites.length === 0 ? (
          <div className="text-muted-foreground flex h-20 items-center justify-center">
            <p className="text-sm">No satellites assigned</p>
          </div>
        ) : (
          <div className="space-y-2">
            {satellites.map((sat) => {
              const hasCollision = sat.CollisionGroups.some(
                (cg) => cg.isCollision,
              );
              const isExpanded = expandedId === sat.noradId;

              return (
                <div
                  key={sat.noradId}
                  className={`border-border bg-card hover:bg-secondary/30 rounded-lg border transition-colors ${
                    hasCollision ? "border-destructive/50" : ""
                  }`}
                >
                  <button
                    onClick={() =>
                      setExpandedId(isExpanded ? null : sat.noradId)
                    }
                    className="flex w-full items-center justify-between p-3 text-left"
                  >
                    <div className="flex items-center gap-3">
                      {isExpanded ? (
                        <ChevronDown className="text-muted-foreground h-4 w-4" />
                      ) : (
                        <ChevronRight className="text-muted-foreground h-4 w-4" />
                      )}
                      <div>
                        <p className="text-foreground font-medium">
                          {sat.name}
                        </p>
                        <div className="text-muted-foreground flex items-center gap-2 text-xs">
                          <span>NORAD: {sat.noradId}</span>
                          <span>•</span>
                          <span className="flex items-center gap-1">
                            <Orbit className="h-3 w-3" />
                            {sat.type}
                          </span>
                        </div>
                      </div>
                    </div>
                    <div className="flex items-center gap-2">
                      {hasCollision ? (
                        <div className="bg-destructive/10 flex items-center gap-1 rounded-full px-2 py-1">
                          <AlertTriangle className="text-destructive h-3 w-3" />
                          <span className="text-destructive text-xs font-medium">
                            {sat.CollisionGroups.length} alerts
                          </span>
                        </div>
                      ) : (
                        <div className="bg-success/10 flex items-center gap-1 rounded-full px-2 py-1">
                          <CheckCircle className="text-success h-3 w-3" />
                          <span className="text-success text-xs font-medium">
                            Safe
                          </span>
                        </div>
                      )}
                    </div>
                  </button>

                  {isExpanded && (
                    <div className="border-border border-t px-3 pt-2 pb-3">
                      <div className="grid grid-cols-2 gap-4 text-sm">
                        <div className="col-span-2">
                          <p className="text-muted-foreground text-xs">
                            TLE Line 1
                          </p>
                          <p
                            className="text-foreground font-mono text-xs break-all"
                            title={sat.tle1}
                          >
                            {sat.tle1}
                          </p>
                        </div>
                        <div className="col-span-2">
                          <p className="text-muted-foreground text-xs">
                            TLE Line 2
                          </p>
                          <p
                            className="text-foreground font-mono text-xs break-all"
                            title={sat.tle2}
                          >
                            {sat.tle2}
                          </p>
                        </div>
                        <div>
                          <p className="text-muted-foreground text-xs">Added</p>
                          <p className="text-foreground text-xs">
                            {formatDate(sat.createdAt)}
                          </p>
                        </div>
                        <div>
                          <p className="text-muted-foreground text-xs">
                            Last Updated
                          </p>
                          <p className="text-foreground text-xs">
                            {formatDate(sat.updatedAt)}
                          </p>
                        </div>
                      </div>

                      {sat.CollisionGroups.length > 0 && (
                        <div className="mt-3">
                          <p className="text-muted-foreground mb-2 text-xs font-medium">
                            Collision Groups ({sat.CollisionGroups.length})
                          </p>
                          <div className="space-y-1">
                            {sat.CollisionGroups.map((cg) => (
                              <div
                                key={cg.id}
                                className={`bg-secondary/30 flex items-center justify-between rounded px-2 py-1 text-xs ${
                                  cg.isCollision
                                    ? "text-destructive"
                                    : "text-muted-foreground"
                                }`}
                              >
                                <span>
                                  {cg.isCollision
                                    ? "⚠️ Collision Risk"
                                    : "Monitored"}
                                </span>
                                <span>
                                  Risk: {(cg.riskProbability * 100).toFixed(1)}%
                                </span>
                              </div>
                            ))}
                          </div>
                        </div>
                      )}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        )}
      </CardContent>
    </Card>
  );
}
