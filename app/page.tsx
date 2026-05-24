"use client";

import { useEffect, useState, useCallback } from "react";
import PriceCard from "@/components/PriceCard";
import AlertModal from "@/components/AlertModal";
import StatsBar from "@/components/StatsBar";

export interface Coin {
  id: string;
  symbol: string;
  name: string;
  image: string;
  current_price: number;
  market_cap: number;
  market_cap_rank: number;
  total_volume: number;
  price_change_percentage_24h: number;
  price_change_percentage_7d_in_currency?: number;
  high_24h: number;
  low_24h: number;
}

export interface Alert {
  id: string;
  coinId: string;
  coinName: string;
  type: "above" | "below";
  targetPrice: number;
  createdAt: number;
  triggered: boolean;
}

export default function Home() {
  const [coins, setCoins] = useState<Coin[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [search, setSearch] = useState("");
  const [alerts, setAlerts] = useState<Alert[]>([]);
  const [selectedCoin, setSelectedCoin] = useState<Coin | null>(null);
  const [lastUpdate, setLastUpdate] = useState<Date | null>(null);
  const [autoRefresh, setAutoRefresh] = useState(true);

  const fetchPrices = useCallback(async () => {
    try {
      const res = await fetch("/api/prices");
      if (!res.ok) throw new Error(`HTTP ${res.status}`);
      const data = await res.json();
      if (data.error) throw new Error(data.error);
      setCoins(data);
      setLastUpdate(new Date());
      setError(null);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Gagal fetch data");
    } finally {
      setLoading(false);
    }
  }, []);

  // Load alerts from localStorage
  useEffect(() => {
    const saved = localStorage.getItem("crypto-alerts");
    if (saved) {
      try {
        setAlerts(JSON.parse(saved));
      } catch {}
    }
  }, []);

  // Persist alerts
  useEffect(() => {
    localStorage.setItem("crypto-alerts", JSON.stringify(alerts));
  }, [alerts]);

  // Initial + auto refresh
  useEffect(() => {
    fetchPrices();
    if (!autoRefresh) return;
    const interval = setInterval(fetchPrices, 30000);
    return () => clearInterval(interval);
  }, [fetchPrices, autoRefresh]);

  // Check alerts on price update
  useEffect(() => {
    if (coins.length === 0 || alerts.length === 0) return;

    const updated = alerts.map((alert) => {
      if (alert.triggered) return alert;
      const coin = coins.find((c) => c.id === alert.coinId);
      if (!coin) return alert;

      const shouldTrigger =
        (alert.type === "above" && coin.current_price >= alert.targetPrice) ||
        (alert.type === "below" && coin.current_price <= alert.targetPrice);

      if (shouldTrigger) {
        // Show notification
        if ("Notification" in window && Notification.permission === "granted") {
          new Notification(`🚨 Alert: ${coin.name}`, {
            body: `Harga ${alert.type === "above" ? "naik di atas" : "turun di bawah"} $${alert.targetPrice}. Sekarang: $${coin.current_price.toLocaleString()}`,
            icon: coin.image,
          });
        }
        return { ...alert, triggered: true };
      }
      return alert;
    });

    if (JSON.stringify(updated) !== JSON.stringify(alerts)) {
      setAlerts(updated);
    }
  }, [coins, alerts]);

  // Request notification permission
  useEffect(() => {
    if ("Notification" in window && Notification.permission === "default") {
      Notification.requestPermission();
    }
  }, []);

  const addAlert = (coinId: string, coinName: string, type: "above" | "below", targetPrice: number) => {
    const newAlert: Alert = {
      id: crypto.randomUUID(),
      coinId,
      coinName,
      type,
      targetPrice,
      createdAt: Date.now(),
      triggered: false,
    };
    setAlerts((prev) => [...prev, newAlert]);
  };

  const removeAlert = (id: string) => {
    setAlerts((prev) => prev.filter((a) => a.id !== id));
  };

  const filteredCoins = coins.filter(
    (c) =>
      c.name.toLowerCase().includes(search.toLowerCase()) ||
      c.symbol.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <main className="min-h-screen bg-gradient-to-br from-slate-950 via-slate-900 to-slate-950 text-white">
      {/* Header */}
      <header className="border-b border-slate-800 bg-slate-950/50 backdrop-blur-sm sticky top-0 z-40">
        <div className="max-w-7xl mx-auto px-4 py-4 flex items-center justify-between flex-wrap gap-3">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-blue-500 to-purple-600 flex items-center justify-center text-xl font-bold">
              ₿
            </div>
            <div>
              <h1 className="text-xl font-bold">CryptoMonitor</h1>
              <p className="text-xs text-slate-400">Real-Time Price Tracker & Alert</p>
            </div>
          </div>
          <div className="flex items-center gap-3 text-sm">
            {lastUpdate && (
              <span className="text-slate-400">
                Update: {lastUpdate.toLocaleTimeString("id-ID")}
              </span>
            )}
            <button
              onClick={() => setAutoRefresh(!autoRefresh)}
              className={`px-3 py-1.5 rounded-lg text-xs font-medium transition ${
                autoRefresh
                  ? "bg-green-500/20 text-green-400 border border-green-500/30"
                  : "bg-slate-800 text-slate-400 border border-slate-700"
              }`}
            >
              {autoRefresh ? "● Auto-refresh ON" : "○ Manual"}
            </button>
            <button
              onClick={fetchPrices}
              className="px-3 py-1.5 rounded-lg bg-blue-500 hover:bg-blue-600 text-xs font-medium transition"
            >
              ↻ Refresh
            </button>
          </div>
        </div>
      </header>

      <div className="max-w-7xl mx-auto px-4 py-6">
        {/* Stats Overview */}
        <StatsBar coins={coins} alerts={alerts} />

        {/* Active Alerts Section */}
        {alerts.length > 0 && (
          <section className="mb-6 p-4 rounded-xl bg-slate-900/50 border border-slate-800">
            <h2 className="text-sm font-semibold text-slate-400 mb-3 uppercase tracking-wider">
              🔔 Active Alerts ({alerts.filter((a) => !a.triggered).length})
            </h2>
            <div className="flex flex-wrap gap-2">
              {alerts.map((alert) => (
                <div
                  key={alert.id}
                  className={`flex items-center gap-2 px-3 py-2 rounded-lg text-sm ${
                    alert.triggered
                      ? "bg-red-500/10 border border-red-500/30 text-red-400"
                      : "bg-slate-800 border border-slate-700"
                  }`}
                >
                  <span className="font-medium">{alert.coinName}</span>
                  <span className="text-slate-400">
                    {alert.type === "above" ? "↑ >" : "↓ <"} ${alert.targetPrice.toLocaleString()}
                  </span>
                  {alert.triggered && <span className="text-xs">✓ Triggered</span>}
                  <button
                    onClick={() => removeAlert(alert.id)}
                    className="text-slate-500 hover:text-red-400 ml-1"
                    aria-label="Hapus alert"
                  >
                    ✕
                  </button>
                </div>
              ))}
            </div>
          </section>
        )}

        {/* Search */}
        <div className="mb-6 relative">
          <input
            type="text"
            placeholder="Cari coin... (contoh: bitcoin, eth, sol)"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full px-4 py-3 rounded-xl bg-slate-900 border border-slate-800 focus:border-blue-500 focus:outline-none text-white placeholder-slate-500 transition"
          />
          <span className="absolute right-4 top-1/2 -translate-y-1/2 text-slate-500">🔍</span>
        </div>

        {/* Loading / Error / Grid */}
        {loading && (
          <div className="text-center py-20 text-slate-400">
            <div className="inline-block animate-spin w-8 h-8 border-4 border-slate-700 border-t-blue-500 rounded-full mb-3"></div>
            <p>Memuat data harga...</p>
          </div>
        )}

        {error && (
          <div className="p-4 rounded-xl bg-red-500/10 border border-red-500/30 text-red-400 mb-6">
            ⚠️ Error: {error}
          </div>
        )}

        {!loading && !error && (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
            {filteredCoins.map((coin) => (
              <PriceCard
                key={coin.id}
                coin={coin}
                onSetAlert={() => setSelectedCoin(coin)}
                hasAlert={alerts.some((a) => a.coinId === coin.id && !a.triggered)}
              />
            ))}
          </div>
        )}

        {!loading && filteredCoins.length === 0 && !error && (
          <div className="text-center py-20 text-slate-400">
            <p>Tidak ada coin yang cocok dengan pencarian.</p>
          </div>
        )}
      </div>

      {/* Alert Modal */}
      {selectedCoin && (
        <AlertModal
          coin={selectedCoin}
          onClose={() => setSelectedCoin(null)}
          onSave={(type, price) => {
            addAlert(selectedCoin.id, selectedCoin.name, type, price);
            setSelectedCoin(null);
          }}
        />
      )}

      {/* Footer */}
      <footer className="border-t border-slate-800 mt-12 py-6 text-center text-slate-500 text-sm">
        <p>
          CryptoMonitor — Data oleh{" "}
          <a href="https://coingecko.com" className="text-blue-400 hover:underline">
            CoinGecko API
          </a>{" "}
          · Dibuat untuk penelitian akademik
        </p>
      </footer>
    </main>
  );
}
