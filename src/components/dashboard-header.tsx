"use client";

import { useState, useEffect } from "react";
import {
  Satellite,
  AlertTriangle,
  Activity,
  Clock,
  LogOut,
} from "lucide-react";

interface DashboardHeaderProps {
  satelliteCount: number;
  alertCount: number;
}

export function DashboardHeader({
  satelliteCount,
  alertCount,
}: DashboardHeaderProps) {
  const [currentTime, setCurrentTime] = useState(new Date());

  useEffect(() => {
    const timer = setInterval(() => setCurrentTime(new Date()), 1000);
    return () => clearInterval(timer);
  }, []);

  const handleLogout = () => {
    localStorage.removeItem("token");
    window.location.href = "/login";
  };

  return (
    <header className="border-border bg-card/50 border-b backdrop-blur-sm">
      <div className="flex items-center justify-between px-6 py-4">
        <div className="flex items-center gap-4">
          <div className="flex items-center gap-3">
            <div className="relative">
              <Satellite className="text-primary h-8 w-8" />
              <span className="absolute -top-1 -right-1 flex h-3 w-3">
                <span className="bg-primary absolute inline-flex h-full w-full animate-ping rounded-full opacity-75" />
                <span className="bg-primary relative inline-flex h-3 w-3 rounded-full" />
              </span>
            </div>
            <div>
              <h1 className="text-foreground text-xl font-bold tracking-tight">
              CipCop
              </h1>
              <p className="text-muted-foreground text-xs">
                Turkish Satellite Debris Tracking System
              </p>
            </div>
          </div>
        </div>

        <div className="flex items-center gap-6">
          <div className="flex items-center gap-4">
            <div className="bg-secondary flex items-center gap-2 rounded-lg px-3 py-2">
              <Satellite className="text-primary h-4 w-4" />
              <span className="text-sm font-medium">
                {satelliteCount} Active
              </span>
            </div>

            <div
              className={`flex items-center gap-2 rounded-lg px-3 py-2 ${
                alertCount > 0
                  ? "bg-destructive/20 animate-pulse"
                  : "bg-secondary"
              }`}
            >
              <AlertTriangle
                className={`h-4 w-4 ${alertCount > 0 ? "text-destructive" : "text-warning"}`}
              />
              <span className="text-sm font-medium">{alertCount} Alerts</span>
            </div>

            <div className="bg-secondary flex items-center gap-2 rounded-lg px-3 py-2">
              <Activity className="text-success h-4 w-4" />
              <span className="text-sm font-medium">ML Online</span>
            </div>
          </div>

          <div className="border-border bg-background flex items-center gap-2 rounded-lg border px-4 py-2">
            <Clock className="text-muted-foreground h-4 w-4" />
            <div className="font-mono text-sm">
              <span className="text-foreground">
                {currentTime.toLocaleDateString("tr-TR")}
              </span>
              <span className="text-muted-foreground mx-2">|</span>
              <span className="text-primary">
                {currentTime.toLocaleTimeString("tr-TR")}
              </span>
              <span className="text-muted-foreground ml-2">UTC+3</span>
            </div>
          </div>

          <button
            onClick={handleLogout}
            className="bg-secondary text-muted-foreground hover:bg-destructive/10 hover:text-destructive flex items-center gap-2 rounded-lg px-3 py-2 text-sm font-medium"
          >
            <LogOut className="h-4 w-4" />
            Logout
          </button>
        </div>
      </div>
    </header>
  );
}
