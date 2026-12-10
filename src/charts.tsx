import { useEffect, useRef, useState } from 'react'
import { desafios, percepcao } from './data'

const LIME = '#b8f24e', GREEN = '#2f9b5a', DEEP = '#0f6b4a', MUTED = '#9db5a5', DIM = '#4c6456'

function useSize<T extends HTMLElement>() {
  const ref = useRef<T>(null)
  const [s, set] = useState({ w: 0, h: 0 })
  useEffect(() => {
    if (!ref.current) return
    const ro = new ResizeObserver(([e]) => set({ w: e.contentRect.width, h: e.contentRect.height }))
    ro.observe(ref.current)
    return () => ro.disconnect()
  }, [])
  return [ref, s] as const
}

function Defs() {
  return (
    <defs>
      <linearGradient id="gBar" x1="0" x2="1"><stop offset="0" stopColor={DEEP} /><stop offset="1" stopColor={LIME} /></linearGradient>
      <linearGradient id="gBarDim" x1="0" x2="1"><stop offset="0" stopColor="#13301f" /><stop offset="1" stopColor="#2a5a3a" /></linearGradient>
      <linearGradient id="gLine" x1="0" x2="1"><stop offset="0" stopColor={GREEN} /><stop offset="1" stopColor={LIME} /></linearGradient>
      <linearGradient id="gArea" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor={LIME} stopOpacity=".28" /><stop offset="1" stopColor={LIME} stopOpacity="0" /></linearGradient>
      <filter id="glow" x="-20%" y="-50%" width="140%" height="200%"><feGaussianBlur stdDeviation="4" result="b" /><feMerge><feMergeNode in="b" /><feMergeNode in="SourceGraphic" /></feMerge></filter>
      <pattern id="stripes" width="8" height="8" patternUnits="userSpaceOnUse" patternTransform="rotate(45)"><rect width="3" height="8" fill="#ffffff" opacity=".07" /></pattern>
    </defs>
  )
}

export function BarChart() {
  const [ref, { w, h }] = useSize<HTMLDivElement>()
  const n = desafios.length, max = 40
  const padR = 64, rowH = h / n, barH = Math.min(rowH * 0.3, 22), lf = Math.max(11, Math.min(15, rowH / 4))
  const scale = (v: number) => ((w - padR) * v) / max
  return (
    <div ref={ref} className="chart">
      {w > 0 && (
        <svg width={w} height={h}>
          <Defs />
          {[10, 20, 30, 40].map(t => (
            <line key={t} x1={scale(t)} x2={scale(t)} y1={0} y2={h} stroke="#15281e" strokeDasharray="2 6" />
          ))}
          {desafios.map((d, i) => {
            const hot = i === 0, cy = rowH * i + rowH / 2, bw = scale(d.v), by = cy + 2
            return (
              <g key={d.label}>
                <text className="mono" x={0} y={cy - 8} fill={hot ? LIME : DIM} fontSize="12">{String(i + 1).padStart(2, '0')}</text>
                <text x={26} y={cy - 8} fill={hot ? '#e6edf6' : MUTED} fontSize={hot ? lf + 1 : lf} fontWeight={hot ? 700 : 500}>{d.label}</text>
                <rect x={0} y={by} width={w - padR} height={barH} rx={barH / 2} fill="#0c1912" />
                <g className="grow" style={{ animationDelay: `${i * 0.15}s` }}>
                  <rect x={0} y={by} width={bw} height={barH} rx={barH / 2} fill={hot ? 'url(#gBar)' : 'url(#gBarDim)'} filter={hot ? 'url(#glow)' : undefined} />
                  <rect x={0} y={by} width={bw} height={barH} rx={barH / 2} fill="url(#stripes)" />
                </g>
                <text className="mono fade" style={{ animationDelay: `${0.9 + i * 0.15}s` }} x={w - padR + 12} y={by + barH / 2 + 7}
                  fill={hot ? LIME : MUTED} fontSize={hot ? lf + 8 : lf + 4} fontWeight="700" filter={hot ? 'url(#glow)' : undefined}>{d.v}%</text>
              </g>
            )
          })}
        </svg>
      )}
    </div>
  )
}

function smooth(p: [number, number][]) {
  let d = `M${p[0][0]},${p[0][1]}`
  for (let i = 0; i < p.length - 1; i++) {
    const [x0, y0] = p[i - 1] ?? p[i], [x1, y1] = p[i], [x2, y2] = p[i + 1], [x3, y3] = p[i + 2] ?? p[i + 1]
    d += ` C${x1 + (x2 - x0) / 6},${y1 + (y2 - y0) / 6} ${x2 - (x3 - x1) / 6},${y2 - (y3 - y1) / 6} ${x2},${y2}`
  }
  return d
}

export function LineChart() {
  const [ref, { w, h }] = useSize<HTMLDivElement>()
  const fs = Math.max(10, Math.min(13, w / 50)), pl = 44, pr = 44, pt = 36, pb = 48, max = 70, last = percepcao.length - 1
  const x = (i: number) => pl + (i * (w - pl - pr)) / last
  const y = (v: number) => pt + (h - pt - pb) * (1 - v / max)
  const pts = percepcao.map((d, i) => [x(i), y(d.v)] as [number, number])
  const line = smooth(pts)
  return (
    <div ref={ref} className="chart">
      {w > 0 && (
        <svg width={w} height={h}>
          <Defs />
          {[0, 20, 40, 60].map(g => (
            <g key={g}>
              <line x1={pl} x2={w - pr} y1={y(g)} y2={y(g)} stroke="#15281e" strokeDasharray="2 6" />
              <text className="mono" x={pl - 10} y={y(g) + 4} textAnchor="end" fill={DIM} fontSize="11">{g}%</text>
            </g>
          ))}
          <path className="fade" style={{ animationDelay: '1.1s' }} d={`${line} L${x(last)},${y(0)} L${x(0)},${y(0)} Z`} fill="url(#gArea)" />
          <path className="draw" d={line} fill="none" stroke="url(#gLine)" strokeWidth="3.5" strokeLinecap="round" filter="url(#glow)" />
          {percepcao.map((d, i) => {
            const end = i === last
            return (
              <g key={d.label} className="fade" style={{ animationDelay: `${0.4 + i * 0.25}s` }}>
                <line x1={x(i)} x2={x(i)} y1={y(d.v) + 8} y2={y(0)} stroke={end ? LIME : '#1d3a29'} strokeOpacity={end ? 0.4 : 1} strokeDasharray="2 4" />
                {end && <circle cx={x(i)} cy={y(d.v)} r={14} fill={LIME} opacity=".18" className="pulse" />}
                <circle cx={x(i)} cy={y(d.v)} r={end ? 7 : 5} fill="#04060a" stroke={end ? LIME : GREEN} strokeWidth="3" />
                <text className="mono" x={x(i)} y={y(d.v) - (end ? 20 : 14)} textAnchor="middle" fill={end ? LIME : '#e6edf6'}
                  fontSize={end ? 22 : 15} fontWeight="700" filter={end ? 'url(#glow)' : undefined}>{d.v}%</text>
                <text x={x(i)} y={h - 22} textAnchor="middle" fill={end ? '#e6edf6' : MUTED} fontSize={fs} fontWeight={end ? 700 : 500}>
                  {d.label.split(' ').map((t, k) => <tspan key={k} x={x(i)} dy={k ? fs + 2 : 0}>{t}</tspan>)}
                </text>
              </g>
            )
          })}
        </svg>
      )}
    </div>
  )
}
