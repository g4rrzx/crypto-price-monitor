# 📊 CryptoMonitor - Real-Time Cryptocurrency Price Tracker

Sistem monitoring harga cryptocurrency real-time dengan fitur alert notifikasi berbasis web. Mendukung 20 coin teratas berdasarkan market cap dengan update otomatis setiap 30 detik.

## 🚀 Fitur Utama

### 1. **Real-Time Price Monitoring**
- Tracking 20 cryptocurrency teratas (Bitcoin, Ethereum, Solana, dll)
- Update otomatis setiap 30 detik
- Data dari CoinGecko API (gratis, no API key required)
- Menampilkan: harga current, perubahan 24h/7d, market cap, volume, high/low 24h

### 2. **Price Alert System**
- Set alert ketika harga naik di atas atau turun di bawah target tertentu
- Browser notification real-time saat alert triggered
- Multiple alerts per coin
- Alert tersimpan di localStorage (persistent)
- Quick suggestion: +1%, +5%, +10% atau -1%, -5%, -10%

### 3. **Dashboard Analytics**
- Total market cap top 20 coins
- Total volume 24h
- Jumlah gainers vs losers
- Active alerts counter
- Visual indicators (green/red) untuk perubahan harga

### 4. **User Experience**
- Dark mode UI dengan gradient modern
- Responsive design (mobile, tablet, desktop)
- Search/filter coin by name atau symbol
- Auto-refresh toggle (on/off)
- Manual refresh button
- Loading states & error handling

## 🛠️ Tech Stack

- **Framework:** Next.js 15 (App Router)
- **Language:** TypeScript
- **Styling:** Tailwind CSS
- **API:** CoinGecko Public API (no auth required)
- **Deployment:** Vercel
- **State Management:** React Hooks + localStorage

## 📦 Installation

```bash
# Clone repository
git clone https://github.com/g4rrzx/crypto-price-monitor.git
cd crypto-price-monitor

# Install dependencies
npm install

# Run development server
npm run dev

# Build for production
npm run build

# Start production server
npm start
```

## 🌐 Live Demo

**Production URL:** [https://crypto-price-monitor-g4rrzx.vercel.app](https://crypto-price-monitor-g4rrzx.vercel.app)

## 📸 Screenshots

### 1. Dashboard Utama
![Dashboard](./screenshots/dashboard.png)
*Real-time price cards dengan market stats*

### 2. Price Alert Modal
![Alert Modal](./screenshots/alert-modal.png)
*Set price alert dengan target custom atau quick suggestions*

### 3. Active Alerts
![Active Alerts](./screenshots/active-alerts.png)
*Monitoring semua alert yang aktif*

### 4. Mobile Responsive
![Mobile View](./screenshots/mobile.png)
*Fully responsive di semua device*

### 5. Notification System
![Notification](./screenshots/notification.png)
*Browser notification saat alert triggered*

## 🏗️ Project Structure

```
crypto-price-monitor/
├── app/
│   ├── api/
│   │   └── prices/
│   │       └── route.ts          # API route untuk fetch CoinGecko
│   ├── layout.tsx                # Root layout dengan metadata
│   ├── page.tsx                  # Main page dengan state management
│   └── globals.css               # Global styles
├── components/
│   ├── PriceCard.tsx             # Card component untuk setiap coin
│   ├── AlertModal.tsx            # Modal untuk set alert
│   └── StatsBar.tsx              # Stats overview bar
├── public/
│   └── screenshots/              # Screenshot untuk dokumentasi
├── next.config.ts                # Next.js configuration
├── tailwind.config.ts            # Tailwind configuration
├── tsconfig.json                 # TypeScript configuration
└── package.json                  # Dependencies
```

## 🔧 Configuration

### Environment Variables (Optional)
Tidak ada environment variable yang required. CoinGecko Public API tidak memerlukan API key.

### Next.js Config
```typescript
// next.config.ts
const nextConfig = {
  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "coin-images.coingecko.com",
      },
    ],
  },
};
```

## 📊 API Endpoints

### GET /api/prices
Fetch top 20 cryptocurrency prices dari CoinGecko.

**Response:**
```json
[
  {
    "id": "bitcoin",
    "symbol": "btc",
    "name": "Bitcoin",
    "image": "https://...",
    "current_price": 67500.00,
    "market_cap": 1320000000000,
    "market_cap_rank": 1,
    "total_volume": 28000000000,
    "price_change_percentage_24h": 2.5,
    "price_change_percentage_7d_in_currency": 5.2,
    "high_24h": 68000.00,
    "low_24h": 66500.00
  }
]
```

**Revalidation:** 30 seconds (server-side cache)

## 🎯 Use Cases

### 1. Trader/Investor
- Monitor portfolio coins real-time
- Set alert untuk entry/exit points
- Track market trends (gainers/losers)

### 2. Researcher/Student
- Studi kasus sistem informasi real-time
- Implementasi notification system
- Analisis data cryptocurrency

### 3. Developer
- Contoh implementasi Next.js 15 App Router
- Integration dengan third-party API
- State management dengan React Hooks

## 🔐 Security & Privacy

- **No Authentication Required:** Public data, no user accounts
- **Client-Side Storage:** Alerts tersimpan di browser localStorage
- **No Backend Database:** Stateless architecture
- **HTTPS Only:** Deployed dengan SSL/TLS
- **No Personal Data:** Tidak mengumpulkan data pribadi user

## 🚀 Deployment

### Deploy ke Vercel (Recommended)

```bash
# Install Vercel CLI
npm i -g vercel

# Login
vercel login

# Deploy
vercel --prod
```

### Deploy ke Netlify

```bash
# Build
npm run build

# Deploy folder .next
netlify deploy --prod --dir=.next
```

## 📈 Performance

- **Lighthouse Score:** 95+ (Performance, Accessibility, Best Practices, SEO)
- **First Contentful Paint:** < 1.5s
- **Time to Interactive:** < 3s
- **Bundle Size:** ~200KB (gzipped)
- **API Response Time:** ~500ms (CoinGecko)

## 🐛 Known Issues & Limitations

1. **CoinGecko Rate Limit:** 10-50 calls/minute (public API)
   - Mitigasi: Server-side caching 30s
2. **Browser Notification:** Requires user permission
   - Fallback: Visual alert di UI
3. **localStorage Limit:** ~5MB per domain
   - Praktis: Support ratusan alerts

## 🔮 Future Enhancements

- [ ] Historical price charts (7d, 30d, 1y)
- [ ] Portfolio tracking (buy price, quantity, P&L)
- [ ] Telegram/WhatsApp notification integration
- [ ] Multi-currency support (IDR, EUR, JPY)
- [ ] Advanced filters (by market cap, volume, change %)
- [ ] Watchlist/favorites feature
- [ ] Export data to CSV/Excel

## 📚 Research Context

Project ini dikembangkan sebagai bagian dari penelitian:

**Judul:** "Rancang Bangun Sistem Monitoring Harga Cryptocurrency Real-Time dengan Fitur Alert Notifikasi Berbasis Web"

**Institusi:** Program Studi Teknik Informatika, Universitas Pamulang

**Metode:** System Development Life Cycle (SDLC) - Waterfall Model

**Kontribusi:**
- Implementasi real-time data fetching dengan server-side caching
- Browser notification API integration
- Responsive UI/UX design untuk multi-device
- Stateless architecture tanpa backend database

## 👨‍💻 Author

**Tegar Andriyansyah**
- GitHub: [@g4rrzx](https://github.com/g4rrzx)
- Email: tegar.andriyansyah@students.unpam.ac.id
- LinkedIn: [Tegar Andriyansyah](https://linkedin.com/in/g4rrzx)

## 📄 License

MIT License - feel free to use for educational or commercial purposes.

## 🙏 Acknowledgments

- [CoinGecko](https://coingecko.com) - Cryptocurrency data API
- [Next.js](https://nextjs.org) - React framework
- [Tailwind CSS](https://tailwindcss.com) - Utility-first CSS
- [Vercel](https://vercel.com) - Deployment platform

---

**⭐ Star this repo if you find it useful!**
