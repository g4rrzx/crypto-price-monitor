"use client";

import Image from "next/image";
import { Coin } from "@/app/page";

interface Props {
  coin: Coin;
  onSetAlert: () => void;
  hasAlert: boolean;
}

export default function PriceCard({ coin, onSetAlert, hasAlert }: Props) {
  const change24h = coin.price_change_percentage_24h ?? 0;
  const change7d = coin.price_change_percentage_7d_in_currency ?? 0;
  const isPositive = change24h >= 0;

  return (
    <div className="group relative p-5 rounded-xl bg-slate-900/70 border border-slate-800 hover:border-slate-700 transition-all hover:scale-[1.02]">
      {/* Rank badge */}
      <div className="absolute top-3 right-3 px-2 py-0.5 rounded-md bg-slate-800 text-xs text-slate-400">
        #{coin.market_cap_rank}
      </div>

      {/* Header */}
      <div className="flex items-center gap-3 mb-4">
        <Image
          src={coin.image}
          alt={coin.name}
          width={36}
          height={36}
          className="rounded-full"
          unoptimized
        />
        <div>
          <h3 className="font-semibold text-white">{coin.name}</h3>
          <p className="text-xs text-slate-400 uppercase">{coin.symbol}</p>
        </div>
      </div>

      {/* Price */}
      <div className="mb-3">
        <p className="text-2xl font-bold text-white">
          $
          {coin.current_price.toLocaleString("en-US", {
            minimumFractionDigits: coin.current_price < 1 ? 4 : 2,
            maximumFractionDigits: coin.current_price < 1 ? 6 : 2,
          })}
        </p>
        <div className="flex items-center gap-2 mt-1">
          <span
            className={`text-sm font-medium ${
              isPositive ? "text-green-400" : "text-red-400"
            }`}
          >
            {isPositive ? "▲" : "▼"} {Math.abs(change24h).toFixed(2)}%
          </span>
          <span className="text-xs text-slate-500">24h</span>
        </div>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-2 gap-2 mb-4 text-xs">
        <div className="p-2 rounded-lg bg-slate-800/50">
          <p className="text-slate-500">Market Cap</p>
          <p className="font-medium text-white">${formatLarge(coin.market_cap)}</p>
        </div>
        <div className="p-2 rounded-lg bg-slate-800/50">
          <p className="text-slate-500">Volume 24h</p>
          <p className="font-medium text-white">${formatLarge(coin.total_volume)}</p>
        </div>
        <div className="p-2 rounded-lg bg-slate-800/50">
          <p className="text-slate-500">High 24h</p>
          <p className="font-medium text-white">${coin.high_24h.toLocaleString()}</p>
        </div>
        <div className="p-2 rounded-lg bg-slate-800/50">
          <p className="text-slate-500">Low 24h</p>
          <p className="font-medium text-white">${coin.low_24h.toLocaleString()}</p>
        </div>
      </div>

      {/* 7d trend */}
      <div className="text-xs text-slate-400 mb-3">
        7d:{" "}
        <span className={change7d >= 0 ? "text-green-400" : "text-red-400"}>
          {change7d >= 0 ? "+" : ""}
          {change7d.toFixed(2)}%
        </span>
      </div>

      {/* Alert button */}
      <button
        onClick={onSetAlert}
        className={`w-full py-2 rounded-lg text-sm font-medium transition ${
          hasAlert
            ? "bg-yellow-500/20 text-yellow-400 border border-yellow-500/30"
            : "bg-blue-500/10 text-blue-400 border border-blue-500/30 hover:bg-blue-500/20"
        }`}
      >
        {hasAlert ? "🔔 Alert Active" : "+ Set Alert"}
      </button>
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
