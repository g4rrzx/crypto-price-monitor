"use client";

import { useState } from "react";
import { Coin } from "@/app/page";

interface Props {
  coin: Coin;
  onClose: () => void;
  onSave: (type: "above" | "below", targetPrice: number) => void;
}

export default function AlertModal({ coin, onClose, onSave }: Props) {
  const [type, setType] = useState<"above" | "below">("above");
  const [price, setPrice] = useState(coin.current_price.toString());
  const [error, setError] = useState("");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const parsed = parseFloat(price);
    if (isNaN(parsed) || parsed <= 0) {
      setError("Harga tidak valid");
      return;
    }
    onSave(type, parsed);
  };

  const suggestPercent = (percent: number) => {
    const direction = type === "above" ? 1 : -1;
    const newPrice = coin.current_price * (1 + (direction * percent) / 100);
    setPrice(newPrice.toFixed(coin.current_price < 1 ? 6 : 2));
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 backdrop-blur-sm p-4"
      onClick={onClose}
    >
      <div
        className="w-full max-w-md p-6 rounded-2xl bg-slate-900 border border-slate-800"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-lg font-bold">Set Price Alert</h2>
          <button
            onClick={onClose}
            className="text-slate-400 hover:text-white text-xl"
            aria-label="Tutup"
          >
            ✕
          </button>
        </div>

        <div className="flex items-center gap-3 mb-5 p-3 rounded-lg bg-slate-800/50">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={coin.image} alt={coin.name} width={32} height={32} className="rounded-full" />
          <div className="flex-1">
            <p className="font-medium">{coin.name}</p>
            <p className="text-sm text-slate-400">
              Current: $
              {coin.current_price.toLocaleString("en-US", {
                minimumFractionDigits: coin.current_price < 1 ? 4 : 2,
                maximumFractionDigits: coin.current_price < 1 ? 6 : 2,
              })}
            </p>
          </div>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          {/* Type selector */}
          <div>
            <label className="block text-sm text-slate-400 mb-2">Trigger ketika harga</label>
            <div className="grid grid-cols-2 gap-2">
              <button
                type="button"
                onClick={() => setType("above")}
                className={`py-2.5 rounded-lg font-medium transition ${
                  type === "above"
                    ? "bg-green-500/20 text-green-400 border border-green-500/40"
                    : "bg-slate-800 text-slate-400 border border-slate-700"
                }`}
              >
                ▲ Naik di atas
              </button>
              <button
                type="button"
                onClick={() => setType("below")}
                className={`py-2.5 rounded-lg font-medium transition ${
                  type === "below"
                    ? "bg-red-500/20 text-red-400 border border-red-500/40"
                    : "bg-slate-800 text-slate-400 border border-slate-700"
                }`}
              >
                ▼ Turun di bawah
              </button>
            </div>
          </div>

          {/* Price input */}
          <div>
            <label className="block text-sm text-slate-400 mb-2">Target Harga (USD)</label>
            <div className="relative">
              <span className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400">$</span>
              <input
                type="number"
                step="any"
                value={price}
                onChange={(e) => {
                  setPrice(e.target.value);
                  setError("");
                }}
                className="w-full pl-8 pr-4 py-3 rounded-lg bg-slate-800 border border-slate-700 focus:border-blue-500 focus:outline-none text-white"
                required
              />
            </div>
            {error && <p className="text-red-400 text-sm mt-1">{error}</p>}

            {/* Quick suggestions */}
            <div className="flex gap-2 mt-2">
              {[1, 5, 10].map((p) => (
                <button
                  key={p}
                  type="button"
                  onClick={() => suggestPercent(p)}
                  className="flex-1 py-1.5 text-xs rounded-md bg-slate-800/50 hover:bg-slate-800 text-slate-400 transition"
                >
                  {type === "above" ? "+" : "-"}
                  {p}%
                </button>
              ))}
            </div>
          </div>

          {/* Submit */}
          <button
            type="submit"
            className="w-full py-3 rounded-lg bg-gradient-to-r from-blue-500 to-purple-600 hover:opacity-90 font-medium transition"
          >
            Buat Alert
          </button>
        </form>
      </div>
    </div>
  );
}
