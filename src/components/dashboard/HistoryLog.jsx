import { useMemo, useState } from 'react'
import { History, Search, Download } from 'lucide-react'
import Card, { CardHeader } from '../ui/Card'
import Table from '../ui/Table'
import Badge, { statusTone } from '../ui/Badge'
import { historyLog } from '../../data/mockData'

const AREAS = ['All', 'Area A', 'Area B', 'Area C', 'Area D']
const STATUSES = ['All', 'Completed', 'Partial']

export default function HistoryLog() {
  const [area, setArea] = useState('All')
  const [status, setStatus] = useState('All')
  const [query, setQuery] = useState('')

  const rows = useMemo(
    () =>
      historyLog.filter((r) => {
        const matchArea = area === 'All' || r.area === area
        const matchStatus = status === 'All' || r.status === status
        const q = query.toLowerCase()
        const matchQuery =
          !q ||
          r.id.toLowerCase().includes(q) ||
          r.area.toLowerCase().includes(q) ||
          r.robotId.toLowerCase().includes(q)
        return matchArea && matchStatus && matchQuery
      }),
    [area, status, query],
  )

  const total = rows.reduce((s, r) => s + r.collected, 0).toFixed(1)

  const columns = [
    { key: 'id', header: 'Run', render: (r) => <span className="font-mono text-xs text-slate-500">{r.id}</span> },
    { key: 'robotId', header: 'Robot', render: (r) => <span className="font-mono text-xs text-brand-300">{r.robotId}</span> },
    { key: 'date', header: 'Date' },
    { key: 'area', header: 'Zone', render: (r) => <span className="font-medium text-slate-200">{r.area}</span> },
    { key: 'collected', header: 'Collected', align: 'right', render: (r) => <span className="font-semibold text-white tabular-nums">{r.collected.toFixed(1)} kg</span> },
    { key: 'duration', header: 'Duration', align: 'right' },
    { key: 'status', header: 'Status', render: (r) => <Badge tone={statusTone(r.status)}>{r.status}</Badge> },
  ]

  return (
    <section id="history" className="scroll-mt-24">
      <Card>
        <CardHeader
          title="Collection History"
          subtitle={`${rows.length} runs · ${total} kg total`}
          icon={History}
          action={
            <button className="hidden items-center gap-1.5 rounded-lg border border-white/[0.06] bg-surface-800/60 px-2.5 py-1.5 text-xs font-medium text-slate-400 hover:text-slate-200 sm:flex">
              <Download size={13} /> Export
            </button>
          }
        />

        <div className="flex flex-col gap-2.5 px-5 py-4 sm:flex-row sm:items-center">
          <div className="flex flex-1 items-center gap-2 rounded-xl border border-white/[0.06] bg-surface-900/50 px-3 py-2">
            <Search size={15} className="text-slate-500" />
            <input
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search run, robot or zone…"
              className="w-full bg-transparent text-sm text-slate-200 outline-none placeholder:text-slate-600"
            />
          </div>
          <Select label="Zone" value={area} onChange={setArea} options={AREAS} />
          <Select label="Status" value={status} onChange={setStatus} options={STATUSES} />
        </div>

        <div className="px-2 pb-4">
          <Table columns={columns} rows={rows} empty="No runs match the current filters." />
        </div>
      </Card>
    </section>
  )
}

function Select({ label, value, onChange, options }) {
  return (
    <label className="flex items-center gap-2 rounded-xl border border-white/[0.06] bg-surface-900/50 px-3 py-2">
      <span className="text-xs font-medium text-slate-500">{label}</span>
      <select
        value={value}
        onChange={(e) => onChange(e.target.value)}
        className="bg-transparent text-sm font-medium text-slate-200 outline-none [&>option]:bg-surface-800"
      >
        {options.map((o) => (
          <option key={o} value={o}>{o}</option>
        ))}
      </select>
    </label>
  )
}
