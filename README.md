# ♻️ SGCR — Smart Garbage Collector Robot · Control Center

A **premium, enterprise-grade IoT control dashboard** that simulates a smart-city
garbage collection fleet in real time. Dark-mode SaaS UI (think AWS IoT Console /
Tesla Fleet / Smart City control room), a live multi-robot simulation engine, and
a priority-based alert system — all on realistic mock data, structured to later
wire up to real **Arduino sensors + Firebase** with no UI changes.

![React](https://img.shields.io/badge/React-18-149eca) ![Vite](https://img.shields.io/badge/Vite-5-646cff) ![Tailwind](https://img.shields.io/badge/TailwindCSS-3-38bdf8) ![Framer](https://img.shields.io/badge/Framer_Motion-11-ff4d8d)

---

## ✨ Highlights

### Enterprise SaaS design system
- **Dark mode by default** — cool blue-slate surface ramp, ambient glow + faint grid "control-room" backdrop
- **Glassmorphism** cards, soft shadows, blur, consistent spacing & typography hierarchy
- **Micro-interactions** via Framer Motion — card hover lift, animated nav indicator, spring-in alerts, animated map robots
- IoT color system: **blue = active · green = success · amber = warning · red = critical**

### Real-time simulation engine
- Ticks every **1.5s** with realistic behavior, not random noise
- **Battery** discharge scales with motion + bin load; **charge** curve tapers near full
- **Bin fill** rises while collecting; emptied at depot
- **Zone routing** — robots physically move between zones on the live map
- **Behavior logic:** battery < 20% → return to base → charge → resume · bin > 85% → pause → return → empty → resume
- Global **pause/resume** from the topbar

### Multi-robot fleet
- **5 robots, fully independent state** (battery, bin, zone, position, efficiency…)
- Click any robot card **or map dot** to focus it in the detailed control panel
- Live fleet KPIs aggregate across all units

### Smart alert system
- Auto-generated on real conditions (low battery, bin full, obstacle, charging, resumed)
- **Priority levels:** Critical / High / Medium / Low — filterable, priority-sorted
- Each alert carries **robot ID + zone + timestamp**, animated in/out feed

### Analytics
- Weekly trend (collected vs. target vs. recycled), comparative zone analysis (stacked)
- Fleet efficiency over time + a live **Efficiency Score** radial gauge with a transparent
  weighted formula: `score = 0.4·route + 0.3·battery + 0.3·yield`

---

## 🧱 Tech Stack
React 18 · Vite 5 · Tailwind CSS 3 (custom dark design system) · Recharts ·
Framer Motion · lucide-react · **no backend** (mock data + simulation engine)

---

## 🚀 Getting Started

```bash
npm install
npm run dev        # http://localhost:5173

npm run build      # production build
npm run preview
```

---

## 📁 Project Structure

```
src/
├── data/
│   └── mockData.js              # Fleet seeds, zones, analytics, alert model
├── lib/
│   └── simulation.js            # Pure engine: battery/bin physics, routing, state machine, alert derivation
├── hooks/
│   └── useFleetSimulation.js    # Drives the engine: live fleet, alerts, telemetry buffer, selection, pause
├── components/
│   ├── layout/                  # Sidebar (animated nav), Topbar (live ticker + pause)
│   ├── ui/                      # Card, MetricCard, ChartWidget, Table, ProgressBar, Badge, Skeleton
│   └── dashboard/
│       ├── MetricsGrid.jsx       # Live KPI cards
│       ├── RobotCards.jsx        # Selectable fleet cards
│       ├── RobotControlPanel.jsx # Selected-robot detail + live telemetry chart
│       ├── MapSimulation.jsx     # Live zone map with moving robots
│       ├── AnalyticsSection.jsx  # Charts + efficiency-score gauge
│       ├── HistoryLog.jsx        # Filterable run table
│       └── AlertsPanel.jsx       # Priority alert feed
├── App.jsx
├── main.jsx
└── index.css                    # Tailwind + dark design tokens
```

---

## 🔌 Going Live Later

The UI consumes the shapes in `mockData.js` and the state returned by
`useFleetSimulation`. To connect real hardware:

1. Replace `fleetSeed` with your Firebase/REST fleet payload (same shape).
2. Swap the `setInterval` in `useFleetSimulation.js` for a Firebase Realtime DB /
   websocket subscription. Keep `stepRobot` for client-side smoothing or drop it.

No component changes required — the data contract stays identical.

---

> Built as a simulated IoT + AI Smart Garbage Collection System for an FYP demo.
> Hardware integration (ultrasonic + GPS + load-cell sensors on Arduino) is next.
