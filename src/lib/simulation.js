// ─────────────────────────────────────────────────────────────────────────────
// SGCR · Simulation Engine (pure logic)
//
// Pure, side-effect-free step functions that evolve a robot's telemetry one tick
// at a time. The React hook (useFleetSimulation) owns the interval + state; this
// module owns the *physics & behavior*, so it can be unit-tested or swapped for
// real Firebase/Arduino reads without touching the UI.
// ─────────────────────────────────────────────────────────────────────────────

import { zones, zoneList } from '../data/mockData'

export const clamp = (n, min, max) => Math.min(max, Math.max(min, n))
const noise = (amount) => Math.random() * amount * 2 - amount
const round = (n, p = 1) => Math.round(n * 10 ** p) / 10 ** p

const zoneById = (id) => zones.find((z) => z.id === id) || zones[0]
const depot = zoneById('depot')

// Behavior thresholds (single source of truth for the whole system).
export const THRESHOLDS = {
  batteryLow: 20, // % → return to base
  batteryCritical: 10, // % → critical alert
  batteryFull: 95, // % → resume from charge
  binFull: 85, // % → pause collection, return to empty
}

// Pick a collection zone different from the current one.
function pickNextZone(currentZoneId) {
  const options = zoneList.filter((z) => z.id !== currentZoneId)
  return options[Math.floor(Math.random() * options.length)]
}

// Move a robot's position toward its target zone. Returns {position, arrived}.
function advancePosition(robot) {
  const target = zoneById(robot.targetZoneId)
  const dx = target.x - robot.position.x
  const dy = target.y - robot.position.y
  const dist = Math.hypot(dx, dy)

  if (dist < 1.6) {
    return { position: { x: target.x, y: target.y }, arrived: true }
  }
  // Step proportional to speed so faster robots cover ground quicker.
  const step = clamp(robot.speed * 1.4, 0.8, 3)
  return {
    position: {
      x: round(robot.position.x + (dx / dist) * step, 2),
      y: round(robot.position.y + (dy / dist) * step, 2),
    },
    arrived: false,
  }
}

// Realistic-ish battery model: discharge scales with motion + load (bin weight);
// charging tapers as it approaches full (constant-voltage phase).
function nextBattery(robot) {
  if (robot.status === 'Charging') {
    const headroom = THRESHOLDS.batteryFull + 5 - robot.battery
    const rate = clamp(headroom / 28, 0.4, 1.8) // taper near full
    return clamp(robot.battery + rate, 0, 100)
  }
  const moving = robot.status === 'Active' || robot.status === 'Returning'
  if (!moving) return clamp(robot.battery - 0.04 + noise(0.02), 0, 100) // idle leak
  const loadFactor = 1 + robot.binLevel / 220 // heavier bin → more drain
  const drain = (0.5 + robot.speed * 0.12) * loadFactor + noise(0.06)
  return clamp(robot.battery - drain, 0, 100)
}

/**
 * Advance one robot by a single tick. Pure: same input → deterministic-ish output
 * (modulo the intentional noise). Implements the full behavior state machine:
 *   Active → (battery low) → Returning → Charging → Idle → Active
 *   Active → (bin full)   → Returning(empty) → Active
 */
export function stepRobot(robot) {
  let next = { ...robot, position: { ...robot.position } }

  // 1) Battery + thermal model
  next.battery = round(nextBattery(robot), 1)
  const moving = robot.status === 'Active' || robot.status === 'Returning'
  next.temperature = Math.round(
    clamp(robot.temperature + (moving ? 0.3 : -0.4) + noise(0.8), 28, 58),
  )

  // 2) Behavior transitions ---------------------------------------------------
  if (next.status === 'Charging') {
    if (next.battery >= THRESHOLDS.batteryFull) {
      // Charged up → head back out to a fresh zone.
      const z = pickNextZone(robot.zoneId)
      next.status = 'Active'
      next.targetZoneId = z.id
      next.returnReason = null
    }
  } else if (next.status === 'Idle') {
    // Idle robots periodically self-dispatch.
    if (Math.random() < 0.25 && next.battery > THRESHOLDS.batteryLow) {
      const z = pickNextZone(robot.zoneId)
      next.status = 'Active'
      next.targetZoneId = z.id
    }
  } else {
    // Active / Returning / Paused share movement + collection logic below.

    // Trigger: low battery → return to base to charge.
    if (next.battery <= THRESHOLDS.batteryLow && next.status === 'Active') {
      next.status = 'Returning'
      next.returnReason = 'battery'
      next.targetZoneId = 'depot'
    }
    // Trigger: bin full → pause collection, return to base to empty.
    if (next.binLevel >= THRESHOLDS.binFull && next.status === 'Active') {
      next.status = 'Returning'
      next.returnReason = 'bin'
      next.targetZoneId = 'depot'
    }
  }

  // 3) Movement + speed + obstacle -------------------------------------------
  const isMoving = next.status === 'Active' || next.status === 'Returning'
  next.speed = isMoving ? round(clamp(robot.speed + noise(0.25), 0.6, 2.4), 1) : 0
  next.obstacle = isMoving && Math.random() < 0.14 ? 'Detected' : 'Safe'
  if (next.obstacle === 'Detected') next.speed = round(next.speed * 0.4, 1) // slow down

  if (isMoving) {
    const { position, arrived } = advancePosition(next)
    next.position = position
    next.distanceToday = round(robot.distanceToday + 0.03, 2)

    if (arrived) {
      const reached = zoneById(next.targetZoneId)
      next.zoneId = reached.id

      if (next.status === 'Returning') {
        // Arrived at depot — resolve why we came back.
        if (next.returnReason === 'battery') {
          next.status = 'Charging'
        } else if (next.returnReason === 'bin') {
          next.binLevel = 0 // emptied
          const z = pickNextZone('depot')
          next.status = 'Active'
          next.targetZoneId = z.id
        } else {
          next.status = 'Idle'
        }
        next.returnReason = next.status === 'Charging' ? next.returnReason : null
      } else {
        // Active robot reached a collection zone → pick the next one to patrol.
        const z = pickNextZone(reached.id)
        next.targetZoneId = z.id
      }
    }
  }

  // 4) Collection (bin fill + collected weight) ------------------------------
  if (next.status === 'Active') {
    const fill = 1.2 + Math.random() * 2.2
    next.binLevel = clamp(robot.binLevel + fill, 0, 100)
    next.collectedToday = round(robot.collectedToday + fill * 0.45, 1)
    // Efficiency drifts slowly with obstacle penalties.
    const target = next.obstacle === 'Detected' ? 84 : 94
    next.efficiency = round(robot.efficiency + (target - robot.efficiency) * 0.05, 1)
  }

  next.binLevel = round(next.binLevel, 0)
  next.uptime = robot.uptime + 1
  return next
}

// ── Alert derivation ─────────────────────────────────────────────────────────
// Compares previous vs next robot state and emits alerts ONLY on meaningful
// transitions (threshold crossings / status changes) so the feed never spams.
export function deriveAlerts(prev, next, ts) {
  const out = []
  const base = { robotId: next.id, zone: zoneById(next.zoneId).label, ts }

  // Battery crossings
  if (prev.battery >= THRESHOLDS.batteryCritical && next.battery < THRESHOLDS.batteryCritical) {
    out.push({ ...base, type: 'battery', priority: 'Critical', title: 'Critical battery', message: `Battery dropped to ${next.battery}%. Immediate charge required.` })
  } else if (prev.battery >= THRESHOLDS.batteryLow && next.battery < THRESHOLDS.batteryLow) {
    out.push({ ...base, type: 'battery', priority: 'High', title: 'Low battery — returning to base', message: `Battery at ${next.battery}%. Auto-dispatched to depot for charging.` })
  }

  // Bin crossing
  if (prev.binLevel < THRESHOLDS.binFull && next.binLevel >= THRESHOLDS.binFull) {
    out.push({ ...base, type: 'bin', priority: 'High', title: 'Bin near capacity', message: `Bin fill at ${next.binLevel}%. Collection paused — returning to empty.` })
  }

  // Obstacle onset
  if (prev.obstacle === 'Safe' && next.obstacle === 'Detected') {
    out.push({ ...base, type: 'obstacle', priority: 'Medium', title: 'Obstacle detected', message: 'Ultrasonic sensor flagged an object ahead. Re-routing.' })
  }

  // Status changes worth surfacing
  if (prev.status !== 'Charging' && next.status === 'Charging') {
    out.push({ ...base, type: 'system', priority: 'Low', title: 'Charging started', message: 'Docked at depot. Battery charging.' })
  }
  if (prev.returnReason === 'bin' && next.binLevel === 0 && next.status === 'Active') {
    out.push({ ...base, type: 'route', priority: 'Low', title: 'Bin emptied — resuming', message: 'Bin emptied at depot. Resuming collection route.' })
  }

  return out
}
