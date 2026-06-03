import { useEffect, useRef, useState, useMemo, useCallback } from 'react'
import { fleetSeed, alertsSeed } from '../data/mockData'
import { stepRobot, deriveAlerts } from '../lib/simulation'

// Format the current time as HH:MM:SS for alert timestamps.
function stamp() {
  const d = new Date()
  return d.toTimeString().slice(0, 8)
}

let alertSeq = 0

/**
 * Live multi-robot fleet engine.
 *
 * - Advances every robot independently each tick (default 1.5s — "1–2s").
 * - Generates priority-tagged alerts from real state transitions.
 * - Keeps a rolling per-robot telemetry buffer for sparklines/charts.
 * - Exposes a `selectedId` + setter for individual-robot drill-down.
 * - Supports a global pause (freezes the whole simulation).
 *
 * @param {number} interval ms between ticks (default 1500)
 */
export function useFleetSimulation(interval = 1500) {
  const [fleet, setFleet] = useState(fleetSeed)
  const [alerts, setAlerts] = useState(alertsSeed)
  const [selectedId, setSelectedId] = useState(fleetSeed[0].id)
  const [paused, setPaused] = useState(false)

  // Rolling telemetry buffer keyed by robot id → [{ t, battery, bin, speed }].
  const [telemetry, setTelemetry] = useState(() =>
    Object.fromEntries(
      fleetSeed.map((r) => [
        r.id,
        Array.from({ length: 24 }, (_, i) => ({
          t: i, battery: r.battery, bin: r.binLevel, speed: r.speed,
        })),
      ]),
    ),
  )
  const tick = useRef(0)

  useEffect(() => {
    if (paused) return
    const id = setInterval(() => {
      tick.current += 1
      const ts = stamp()
      const newAlerts = []

      setFleet((prevFleet) =>
        prevFleet.map((robot) => {
          const next = stepRobot(robot)
          deriveAlerts(robot, next, ts).forEach((a) => newAlerts.push(a))
          return next
        }),
      )
      // Telemetry buffer is rolled forward in the [fleet] effect below, using the
      // freshly-committed fleet values (avoids stale reads in this closure).

      if (newAlerts.length) {
        setAlerts((prev) =>
          [
            ...newAlerts.map((a) => ({ ...a, id: `live-${++alertSeq}` })),
            ...prev,
          ].slice(0, 20),
        )
      }
    }, interval)
    return () => clearInterval(id)
  }, [interval, paused])

  // Keep telemetry in sync with fleet after each fleet update (avoids stale reads
  // inside the interval closure above).
  useEffect(() => {
    setTelemetry((prev) => {
      const out = {}
      for (const r of fleet) {
        const series = prev[r.id] || []
        out[r.id] = [
          ...series.slice(-23),
          { t: tick.current, battery: r.battery, bin: r.binLevel, speed: r.speed },
        ]
      }
      return out
    })
  }, [fleet])

  const selected = useMemo(
    () => fleet.find((r) => r.id === selectedId) || fleet[0],
    [fleet, selectedId],
  )

  // Aggregate fleet KPIs (drives the overview metric cards live).
  const summary = useMemo(() => {
    const active = fleet.filter((r) => r.status === 'Active' || r.status === 'Returning').length
    const charging = fleet.filter((r) => r.status === 'Charging').length
    const avgBattery = Math.round(fleet.reduce((s, r) => s + r.battery, 0) / fleet.length)
    const avgEfficiency = Math.round(fleet.reduce((s, r) => s + r.efficiency, 0) / fleet.length)
    const totalCollected = Math.round(fleet.reduce((s, r) => s + r.collectedToday, 0))
    const zonesCovered = new Set(fleet.map((r) => r.zoneId).filter((z) => z !== 'depot')).size
    return { active, charging, avgBattery, avgEfficiency, totalCollected, zonesCovered, count: fleet.length }
  }, [fleet])

  const togglePause = useCallback(() => setPaused((p) => !p), [])

  return {
    fleet,
    selected,
    selectedId,
    setSelectedId,
    alerts,
    telemetry,
    summary,
    paused,
    togglePause,
  }
}
