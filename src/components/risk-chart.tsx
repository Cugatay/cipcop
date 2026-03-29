"use client";

import { useState, useEffect } from "react";
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
} from "recharts";
import { TrendingUp } from "lucide-react";

interface CDM {
  id: string;
  minRange: number;
  tca: Date;
  risk: number;
  sourceCreatedAt: Date;
  collisionGroupId: string;
}

interface RiskChartProps {
  cdms: CDM[];
}

export function RiskChart({ cdms }: RiskChartProps) {
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  if (!mounted) {
    return (
      <div className="text-muted-foreground flex h-40 items-center justify-center">
        <p className="text-sm">Loading chart...</p>
      </div>
    );
  }

  if (cdms.length < 2) {
    return (
      <div className="text-muted-foreground flex h-40 items-center justify-center">
        <p className="text-sm">Need at least 2 CDMs for chart</p>
      </div>
    );
  }

  const chartData = cdms.map((cdm, index) => ({
    index,
    date: new Date(cdm.sourceCreatedAt).toLocaleDateString("tr-TR", {
      month: "short",
      day: "numeric",
      hour: "2-digit",
      minute: "2-digit",
    }),
    risk: cdm.risk * 100,
    minRange: cdm.minRange,
  }));

  const latestRisk = chartData[chartData.length - 1]?.risk ?? 0;
  const firstRisk = chartData[0]?.risk ?? 0;
  const isIncreasing = latestRisk > firstRisk;

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2">
          <TrendingUp className="text-primary h-4 w-4" />
          <span className="text-sm font-medium">Risk Evolution</span>
        </div>
        <div className="flex items-center gap-2 text-xs">
          <span className="text-muted-foreground">
            {firstRisk.toFixed(1)}% → {latestRisk.toFixed(1)}%
          </span>
          <span
            className={`flex items-center gap-1 rounded-full px-2 py-0.5 ${
              isIncreasing
                ? "bg-destructive/20 text-destructive"
                : "bg-success/20 text-success"
            }`}
          >
            {isIncreasing ? "↑" : "↓"}{" "}
            {Math.abs(latestRisk - firstRisk).toFixed(1)}%
          </span>
        </div>
      </div>

      <div className="h-48">
        <ResponsiveContainer width="100%" height="100%">
          <LineChart
            data={chartData}
            margin={{ top: 5, right: 5, bottom: 5, left: 0 }}
          >
            <CartesianGrid strokeDasharray="3 3" stroke="#374151" />
            <XAxis
              dataKey="date"
              tick={{ fontSize: 10, fill: "#9ca3af" }}
              tickLine={false}
              axisLine={{ stroke: "#374151" }}
            />
            <YAxis
              domain={[0, 100]}
              tick={{ fontSize: 10, fill: "#9ca3af" }}
              tickLine={false}
              axisLine={{ stroke: "#374151" }}
              tickFormatter={(value) => `${value}%`}
              width={40}
            />
            <Tooltip
              contentStyle={{
                backgroundColor: "hsl(var(--card))",
                border: "1px solid hsl(var(--border))",
                borderRadius: "8px",
                fontSize: "12px",
              }}
              labelStyle={{ color: "hsl(var(--foreground))" }}
              formatter={(value) => [`${Number(value).toFixed(2)}%`, "Risk"]}
            />
            <Line
              type="monotone"
              dataKey="risk"
              stroke="#ef4444"
              strokeWidth={2}
              dot={{ fill: "#ef4444", strokeWidth: 0, r: 4 }}
              activeDot={{
                fill: "#ef4444",
                strokeWidth: 0,
                r: 6,
              }}
            />
          </LineChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}
