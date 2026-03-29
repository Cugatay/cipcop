"use client";

import { use } from "react";
import Link from "next/link";
import {
  AlertTriangle,
  ArrowLeft,
  Calendar,
  Clock,
  Shield,
  Activity,
  TrendingUp,
  Rocket,
  ArrowUp,
  ArrowDown,
  ArrowLeft as ArrowLeftIcon,
  ArrowRight,
  Gauge,
} from "lucide-react";
import { RiskChart } from "@/components/risk-chart";
import { apiReact } from "@/trpc/react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { DashboardHeader } from "@/components/dashboard-header";

interface CDM {
  id: string;
  minRange: number;
  tca: Date;
  risk: number;
  sourceCreatedAt: Date;
  collisionGroupId: string;
}

interface Satellite {
  noradId: number;
  name: string;
  type: string;
}

interface EvasionPlan {
  id: string;
  maneuverEpoch: Date;
  thrustDirection: string;
  requiredDeltaVMS: number;
  newExpectedMissDistanceKm: number;
}

interface CollisionGroup {
  id: string;
  riskProbability: number;
  isCollision: boolean;
  createdAt: Date;
  tca: Date;
  cdms: CDM[];
  satellites: Satellite[];
  EvasionPlan: EvasionPlan | null;
}

function formatDate(date: Date): string {
  return new Date(date).toLocaleDateString("tr-TR", {
    year: "numeric",
    month: "long",
    day: "numeric",
  });
}

function formatDateTime(date: Date): string {
  return new Date(date).toLocaleString("tr-TR");
}

function getThrustIcon(direction: string) {
  const dir = direction.toLowerCase();
  if (dir.includes("+x") || dir.includes("x+"))
    return <ArrowRight className="h-4 w-4" />;
  if (dir.includes("-x") || dir.includes("x-"))
    return <ArrowLeftIcon className="h-4 w-4" />;
  if (dir.includes("+y") || dir.includes("y+"))
    return <ArrowUp className="h-4 w-4" />;
  if (dir.includes("-y") || dir.includes("y-"))
    return <ArrowDown className="h-4 w-4" />;
  if (dir.includes("+z") || dir.includes("z+"))
    return <ArrowUp className="h-4 w-4 rotate-45" />;
  if (dir.includes("-z") || dir.includes("z-"))
    return <ArrowDown className="h-4 w-4 rotate-45" />;
  return <Rocket className="h-4 w-4" />;
}

export default function CollisionDetailPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = use(params);
  const { data, isLoading, error } = apiReact.user.getCollisionGroup.useQuery({
    id,
  });

  const { data: dashData } = apiReact.user.getDashboard.useQuery(undefined, {
    staleTime: Infinity,
  });

  if (isLoading) {
    return (
      <div className="bg-background min-h-screen">
        <div className="border-border bg-card/50 flex h-16 items-center border-b px-6">
          <Link
            href="/"
            className="text-muted-foreground hover:text-foreground flex items-center gap-2 text-sm"
          >
            <ArrowLeft className="h-4 w-4" />
            Back to Dashboard
          </Link>
        </div>
        <div className="flex h-[calc(100vh-4rem)] items-center justify-center">
          <div className="text-center">
            <div className="border-primary mx-auto h-8 w-8 animate-spin rounded-full border-2 border-t-transparent" />
            <p className="text-muted-foreground mt-2 text-sm">Loading...</p>
          </div>
        </div>
      </div>
    );
  }

  if (error || !data) {
    return (
      <div className="bg-background min-h-screen">
        <div className="border-border bg-card/50 flex h-16 items-center border-b px-6">
          <Link
            href="/"
            className="text-muted-foreground hover:text-foreground flex items-center gap-2 text-sm"
          >
            <ArrowLeft className="h-4 w-4" />
            Back to Dashboard
          </Link>
        </div>
        <div className="flex h-[calc(100vh-4rem)] items-center justify-center">
          <div className="text-destructive text-center">
            <AlertTriangle className="mx-auto h-8 w-8" />
            <p className="mt-2">Error loading collision data</p>
            <p className="text-muted-foreground text-sm">{error?.message}</p>
          </div>
        </div>
      </div>
    );
  }

  const collisionGroup: CollisionGroup = data;
  const isCollision = collisionGroup.isCollision;
  const latestCdm = collisionGroup.cdms[collisionGroup.cdms.length - 1];

  return (
    <div className="bg-background min-h-screen">
      <DashboardHeader
        satelliteCount={dashData?.satellites.length ?? 0}
        alertCount={
          dashData?.collisionGroups.filter((cg) => cg.isCollision).length ?? 0
        }
      />
      <main className="p-6">
        <div className="mb-6">
          <Link
            href="/"
            className="text-muted-foreground hover:text-foreground inline-flex items-center gap-2 text-sm"
          >
            <ArrowLeft className="h-4 w-4" />
            Back to Dashboard
          </Link>
        </div>

        <div className="grid gap-6">
          {/* Header Status */}
          <div
            className={`rounded-2xl border p-6 ${
              isCollision
                ? "border-destructive/50 bg-destructive/10"
                : "border-success/50 bg-success/10"
            }`}
          >
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-4">
                <div
                  className={`flex h-16 w-16 items-center justify-center rounded-full ${
                    isCollision ? "bg-destructive/20" : "bg-success/20"
                  }`}
                >
                  {isCollision ? (
                    <AlertTriangle className="text-destructive h-8 w-8" />
                  ) : (
                    <Shield className="text-success h-8 w-8" />
                  )}
                </div>
                <div>
                  <h1 className="text-2xl font-bold">
                    {isCollision
                      ? "Collision Risk Confirmed"
                      : "Under Monitoring"}
                  </h1>
                  <p className="text-muted-foreground">
                    ID: {collisionGroup.id.slice(0, 8).toUpperCase()}
                  </p>
                </div>
              </div>
              <div className="text-right">
                <p className="text-muted-foreground text-sm">
                  Risk Probability
                </p>
                <p
                  className={`text-4xl font-bold ${
                    isCollision ? "text-destructive" : "text-success"
                  }`}
                >
                  {(collisionGroup.riskProbability * 100).toFixed(1)}%
                </p>
              </div>
            </div>
          </div>

          {/* Main Content Grid */}
          <div className="grid gap-6 lg:grid-cols-3">
            {/* Satellites */}
            <Card className="border-border bg-card">
              <CardHeader className="pb-3">
                <CardTitle className="flex items-center gap-2 text-lg">
                  <Activity className="text-primary h-5 w-5" />
                  Involved Satellites
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                {collisionGroup.satellites.map((sat) => (
                  <div
                    key={sat.noradId}
                    className="bg-secondary/30 flex items-center justify-between rounded-lg p-3"
                  >
                    <div>
                      <p className="font-medium">{sat.name}</p>
                      <p className="text-muted-foreground text-xs">
                        NORAD: {sat.noradId}
                      </p>
                    </div>
                    <div className="text-right">
                      <span className="text-muted-foreground text-xs">
                        {sat.type}
                      </span>
                    </div>
                  </div>
                ))}
              </CardContent>
            </Card>

            {/* TCA & Details */}
            <Card className="border-border bg-card">
              <CardHeader className="pb-3">
                <CardTitle className="flex items-center gap-2 text-lg">
                  <Clock className="text-primary h-5 w-5" />
                  Conjunction Details
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="bg-secondary/30 rounded-lg p-3">
                  <p className="text-muted-foreground text-xs">
                    Time of Closest Approach
                  </p>
                  <p className="font-medium">
                    {formatDateTime(collisionGroup.tca)}
                  </p>
                </div>
                {latestCdm && (
                  <div className="bg-secondary/30 rounded-lg p-3">
                    <p className="text-muted-foreground text-xs">
                      Minimum Range
                    </p>
                    <p className="font-medium">{latestCdm.minRange} m</p>
                  </div>
                )}
                <div className="bg-secondary/30 rounded-lg p-3">
                  <p className="text-muted-foreground text-xs">CDM Count</p>
                  <p className="font-medium">
                    {collisionGroup.cdms.length} updates
                  </p>
                </div>
                <div className="bg-secondary/30 rounded-lg p-3">
                  <p className="text-muted-foreground text-xs">
                    First Detected
                  </p>
                  <p className="font-medium">
                    {formatDate(collisionGroup.createdAt)}
                  </p>
                </div>
              </CardContent>
            </Card>

            {/* Evasion Plan */}
            {collisionGroup.EvasionPlan && (
              <Card className="border-border bg-card">
                <CardHeader className="pb-3">
                  <CardTitle className="flex items-center gap-2 text-lg">
                    <Rocket className="text-primary h-5 w-5" />
                    Evasion Plan
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="bg-secondary/30 rounded-lg p-3">
                    <p className="text-muted-foreground text-xs">
                      Maneuver Epoch
                    </p>
                    <p className="font-medium">
                      {formatDateTime(collisionGroup.EvasionPlan.maneuverEpoch)}
                    </p>
                  </div>
                  <div className="bg-secondary/30 rounded-lg p-3">
                    <p className="text-muted-foreground text-xs">
                      Thrust Direction
                    </p>
                    <div className="mt-1 flex items-center gap-2">
                      {getThrustIcon(
                        collisionGroup.EvasionPlan.thrustDirection,
                      )}
                      <span className="font-medium">
                        {collisionGroup.EvasionPlan.thrustDirection}
                      </span>
                    </div>
                  </div>
                  <div className="bg-secondary/30 rounded-lg p-3">
                    <p className="text-muted-foreground text-xs">
                      Required Delta-V
                    </p>
                    <div className="mt-1 flex items-center gap-2">
                      <Gauge className="text-primary h-4 w-4" />
                      <span className="font-medium">
                        {collisionGroup.EvasionPlan.requiredDeltaVMS} m/s
                      </span>
                    </div>
                  </div>
                  <div className="bg-secondary/30 rounded-lg p-3">
                    <p className="text-muted-foreground text-xs">
                      New Expected Miss Distance
                    </p>
                    <p className="font-medium">
                      {collisionGroup.EvasionPlan.newExpectedMissDistanceKm.toFixed(
                        2,
                      )}{" "}
                      km
                    </p>
                  </div>
                </CardContent>
              </Card>
            )}

            {/* Risk Chart */}
            <Card className="border-border bg-card">
              <CardHeader className="pb-3">
                <CardTitle className="flex items-center gap-2 text-lg">
                  <TrendingUp className="text-primary h-5 w-5" />
                  Risk Evolution
                </CardTitle>
              </CardHeader>
              <CardContent>
                <RiskChart cdms={collisionGroup.cdms} />
              </CardContent>
            </Card>
          </div>

          {/* CDM History Table */}
          <Card className="border-border bg-card">
            <CardHeader className="pb-3">
              <CardTitle className="flex items-center gap-2 text-lg">
                <Calendar className="text-primary h-5 w-5" />
                CDM History
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead>
                    <tr className="border-border border-b">
                      <th className="text-muted-foreground pb-2 text-left text-xs font-medium">
                        Date
                      </th>
                      <th className="text-muted-foreground pb-2 text-right text-xs font-medium">
                        Min Range (m)
                      </th>
                      <th className="text-muted-foreground pb-2 text-right text-xs font-medium">
                        Risk
                      </th>
                      <th className="text-muted-foreground pb-2 text-right text-xs font-medium">
                        TCA
                      </th>
                    </tr>
                  </thead>
                  <tbody>
                    {[...collisionGroup.cdms].reverse().map((cdm, i) => (
                      <tr
                        key={cdm.id}
                        className={`border-border/50 border-b ${
                          i === 0 ? "bg-destructive/5" : ""
                        }`}
                      >
                        <td className="py-2 text-sm">
                          {formatDateTime(cdm.sourceCreatedAt)}
                        </td>
                        <td className="py-2 text-right text-sm">
                          {cdm.minRange}
                        </td>
                        <td className="py-2 text-right">
                          <span
                            className={`inline-flex items-center rounded-full px-2 py-0.5 text-xs font-medium ${
                              i > 0 &&
                              cdm.risk > (collisionGroup.cdms[i - 1]?.risk ?? 0)
                                ? "bg-destructive/20 text-destructive"
                                : i > 0 &&
                                    cdm.risk <
                                      (collisionGroup.cdms[i - 1]?.risk ?? 0)
                                  ? "bg-success/20 text-success"
                                  : "bg-muted/20 text-muted-foreground"
                            }`}
                          >
                            {(cdm.risk * 100).toFixed(2)}%
                          </span>
                        </td>
                        <td className="py-2 text-right text-sm">
                          {formatDateTime(cdm.tca)}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </CardContent>
          </Card>
        </div>
      </main>
    </div>
  );
}
