// ─────────────────────────────────────────────────────────────────────────────
// SGCR · Smart Garbage Collector Robot — Mock Data & Fleet Seeds
//
// Shaped to mirror a real Arduino + Firebase backend. The live simulation engine
// (src/lib/simulation.js + src/hooks/useFleetSimulation.js) reads these seeds and
// evolves them over time. Swapping in real data later only means replacing these
// exports / the engine's tick with a websocket or Firebase subscription.
// ─────────────────────────────────────────────────────────────────────────────

// ── Collection zones (used by the map + routing simulation) ──────────────────
// Coordinates are percentages on a 100×100 map grid.
export const zones = [
  { id: 'depot', label: 'Depot', short: 'HQ', x: 12, y: 82, type: 'base' },
  { id: 'A', label: 'Area A', short: 'A', x: 30, y: 30, type: 'zone' },
  { id: 'B', label: 'Area B', short: 'B', x: 54, y: 64, type: 'zone' },
  { id: 'C', label: 'Area C', short: 'C', x: 74, y: 34, type: 'zone' },
  { id: 'D', label: 'Area D', short: 'D', x: 86, y: 68, type: 'zone' },
  { id: 'E', label: 'Area E', short: 'E', x: 58, y: 20, type: 'zone' },
]

export const zoneList = zones.filter((z) => z.type === 'zone')

// ── Fleet seed — each robot carries fully independent state ───────────────────
// status: Active | Returning | Charging | Idle | Paused
export const fleetSeed = [
  {
    id: 'SGCR-01', name: 'EcoBot Alpha', model: 'Mark IV',
    status: 'Active', battery: 86, binLevel: 24, speed: 1.4, obstacle: 'Safe',
    zoneId: 'B', targetZoneId: 'B', position: { x: 54, y: 64 },
    temperature: 36, distanceToday: 3.8, collectedToday: 58.4, efficiency: 94,
    uptime: 312,
  },
  {
    id: 'SGCR-02', name: 'EcoBot Bravo', model: 'Mark IV',
    status: 'Active', battery: 63, binLevel: 51, speed: 1.6, obstacle: 'Safe',
    zoneId: 'C', targetZoneId: 'C', position: { x: 74, y: 34 },
    temperature: 41, distanceToday: 5.1, collectedToday: 47.2, efficiency: 89,
    uptime: 288,
  },
  {
    id: 'SGCR-03', name: 'EcoBot Charlie', model: 'Mark III',
    status: 'Active', battery: 72, binLevel: 38, speed: 1.2, obstacle: 'Safe',
    zoneId: 'A', targetZoneId: 'A', position: { x: 30, y: 30 },
    temperature: 38, distanceToday: 4.4, collectedToday: 61.9, efficiency: 91,
    uptime: 401,
  },
  {
    id: 'SGCR-04', name: 'EcoBot Delta', model: 'Mark IV',
    status: 'Idle', battery: 95, binLevel: 8, speed: 0, obstacle: 'Safe',
    zoneId: 'depot', targetZoneId: 'depot', position: { x: 12, y: 82 },
    temperature: 30, distanceToday: 1.2, collectedToday: 12.0, efficiency: 96,
    uptime: 120,
  },
  {
    id: 'SGCR-05', name: 'EcoBot Echo', model: 'Mark III',
    status: 'Charging', battery: 22, binLevel: 0, speed: 0, obstacle: 'Safe',
    zoneId: 'depot', targetZoneId: 'depot', position: { x: 12, y: 82 },
    temperature: 33, distanceToday: 6.8, collectedToday: 71.3, efficiency: 87,
    uptime: 455,
  },
]

export const robotStatuses = ['Active', 'Returning', 'Charging', 'Idle', 'Paused']

// ── Alert severity / priority model ──────────────────────────────────────────
// priority order is used for sorting + visual weight.
export const PRIORITY = {
  Critical: { rank: 4, tone: 'red' },
  High: { rank: 3, tone: 'red' },
  Medium: { rank: 2, tone: 'amber' },
  Low: { rank: 1, tone: 'blue' },
}

// Seed alerts so the feed isn't empty on first paint.
export const alertsSeed = [
  {
    id: 'seed-1', type: 'route', priority: 'Low', robotId: 'SGCR-01', zone: 'Area B',
    title: 'Route completed', message: 'Finished collection route with 58.4 kg collected.',
    ts: '08:42:11',
  },
  {
    id: 'seed-2', type: 'system', priority: 'Low', robotId: 'Fleet', zone: '—',
    title: 'Firmware synced', message: 'All units synced to firmware v2.3.1.',
    ts: '08:31:04',
  },
  {
    id: 'seed-3', type: 'battery', priority: 'High', robotId: 'SGCR-05', zone: 'Depot',
    title: 'Low battery — returning to base', message: 'Battery at 19%. Auto-dispatched to depot for charging.',
    ts: '08:22:55',
  },
]

// ── Analytics: weekly collection trend (line chart) ──────────────────────────
export const weeklyTrend = [
  { day: 'Mon', collected: 168, target: 180, recycled: 71 },
  { day: 'Tue', collected: 192, target: 180, recycled: 84 },
  { day: 'Wed', collected: 176, target: 180, recycled: 77 },
  { day: 'Thu', collected: 205, target: 180, recycled: 92 },
  { day: 'Fri', collected: 221, target: 180, recycled: 101 },
  { day: 'Sat', collected: 198, target: 180, recycled: 88 },
  { day: 'Sun', collected: 124, target: 180, recycled: 55 },
]

// ── Analytics: zone comparison (bar chart) ───────────────────────────────────
export const areaComparison = [
  { area: 'Area A', organic: 64, recyclable: 38, general: 22 },
  { area: 'Area B', organic: 52, recyclable: 47, general: 31 },
  { area: 'Area C', organic: 71, recyclable: 29, general: 18 },
  { area: 'Area D', organic: 44, recyclable: 33, general: 27 },
  { area: 'Area E', organic: 58, recyclable: 41, general: 24 },
]

// ── Analytics: fleet efficiency over time (area chart) ───────────────────────
export const efficiencyTrend = [
  { week: 'W1', efficiency: 81, fuel: 88 },
  { week: 'W2', efficiency: 84, fuel: 86 },
  { week: 'W3', efficiency: 83, fuel: 85 },
  { week: 'W4', efficiency: 88, fuel: 90 },
  { week: 'W5', efficiency: 90, fuel: 91 },
  { week: 'W6', efficiency: 92, fuel: 93 },
]

// ── Activity / history log (table) ───────────────────────────────────────────
export const historyLog = [
  { id: 'RUN-1042', date: '2026-06-03', robotId: 'SGCR-01', area: 'Area B', collected: 58.4, duration: '1h 12m', status: 'Completed' },
  { id: 'RUN-1041', date: '2026-06-03', robotId: 'SGCR-03', area: 'Area A', collected: 44.1, duration: '0h 54m', status: 'Completed' },
  { id: 'RUN-1040', date: '2026-06-02', robotId: 'SGCR-02', area: 'Area C', collected: 31.7, duration: '0h 47m', status: 'Partial' },
  { id: 'RUN-1039', date: '2026-06-02', robotId: 'SGCR-04', area: 'Area D', collected: 49.9, duration: '1h 03m', status: 'Completed' },
  { id: 'RUN-1038', date: '2026-06-02', robotId: 'SGCR-01', area: 'Area B', collected: 12.2, duration: '0h 21m', status: 'Partial' },
  { id: 'RUN-1037', date: '2026-06-01', robotId: 'SGCR-03', area: 'Area A', collected: 61.5, duration: '1h 18m', status: 'Completed' },
  { id: 'RUN-1036', date: '2026-06-01', robotId: 'SGCR-02', area: 'Area C', collected: 38.0, duration: '0h 51m', status: 'Completed' },
  { id: 'RUN-1035', date: '2026-05-31', robotId: 'SGCR-05', area: 'Area D', collected: 27.3, duration: '0h 39m', status: 'Partial' },
  { id: 'RUN-1034', date: '2026-05-31', robotId: 'SGCR-01', area: 'Area B', collected: 53.6, duration: '1h 07m', status: 'Completed' },
  { id: 'RUN-1033', date: '2026-05-30', robotId: 'SGCR-03', area: 'Area A', collected: 47.8, duration: '0h 58m', status: 'Completed' },
]
