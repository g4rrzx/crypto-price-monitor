"use client";

import { Coin, Alert } from "@/app/page";

interface Props {
  coins: Coin[];
  alerts: Alert[];
}

export default function StatsBar({ coins, alerts }: Props) {
  if (coins.length === 0) return null;

  const totalMarketCap = coins.reduce((sum, c) => sum + c.market_cap, 0);
  const totalVolume = coins.reduce((sum, c) => sum + c.total_volume, 0);
  const gainers = coins.filter((c) => (c.price_change_percentage_24h ?? 0) > 0).length;
  const losers = coins.length - gainers;
  const activeAlerts = alerts.filter((a) => !a.triggered).length;

  return (
    <div className="grid grid-cols-2 lg:grid-cols-5 gap-3 mb-6">
      <Stat label="Top 20 Market Cap" value={`$${formatLarge(totalMarketCap)}`} />
      <Stat label="Volume 24h" value={`$${formatLarge(totalVolume)}`} />
      <Stat label="Gainers" value={gainers.toString()} accent="green" />
      <Stat label="Losers" value={losers.toString()} accent="red" />
      <Stat label="Active Alerts" value={activeAlerts.toString()} accent="blue" />
    </div>
  );
}

function Stat({
  label,
  value,
  accent,
}: {
  label: string;
  value: string;
  accent?: "green" | "red" | "blue";
}) {
  const colors = {
    green: "text-green-400",
    red: "text-red-400",
    blue: "text-blue-400",
  };
  return (
    <div className="p-3 rounded-xl bg-slate-900/70 border border-slate-800">
      <p className="text-xs text-slate-500 uppercase tracking-wider">{label}</p>
      <p className={`text-lg font-bold ${accent ? colors[accent] : "text-white"}`}>{value}</p>
    </div>
  );
}

function formatLarge(num: number): string {
  if (num >= 1e12) return (num / 1e12).toFixed(2) + "T";
  if (num >= 1e9) return (num / 1e9).toFixed(2) + "B";
  if (num >= 1e6) return (num / 1e6).toFixed(2) + "M";
  if (num >= 1e3) return (num / 1e3).toFixed(2) + "K";
  return num.toFixed(2);
}
