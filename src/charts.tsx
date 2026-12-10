import { desafios, percepcao } from './data'

export function BarChart() {
  const W = 600, rowH = 46, labelW = 220, max = 40
  return (
    <svg viewBox={`0 0 ${W} ${desafios.length * rowH}`} preserveAspectRatio="xMidYMid meet">
      <defs>
        <linearGradient id="bg" x1="0" x2="1"><stop offset="0" stopColor="#0f6b4a" /><stop offset="1" stopColor="#b8f24e" /></linearGradient>
        <filter id="glow"><feGaussianBlur stdDeviation="3" result="b" /><feMerge><feMergeNode in="b" /><feMergeNode in="SourceGraphic" /></feMerge></filter>
      </defs>
      {desafios.map((d, i) => {
        const y = i * rowH, w = ((W - labelW - 60) * d.v) / max, hot = i === 0
        return (
          <g key={d.label}>
            <text x={0} y={y + 27} fill={hot ? '#e6edf6' : '#9db5a5'} fontSize="15">{d.label}</text>
            <rect x={labelW} y={y + 10} width={W - labelW - 60} height={24} rx={4} fill="#0e1c15" />
            <rect className="grow" style={{ animationDelay: `${i * 0.15}s` }} x={labelW} y={y + 10} width={w} height={24} rx={4}
              fill={hot ? 'url(#bg)' : '#1f3d2c'} filter={hot ? 'url(#glow)' : undefined} />
            <text className="mono fade" style={{ animationDelay: `${0.8 + i * 0.15}s` }} x={labelW + w + 10} y={y + 28}
              fill={hot ? '#a6ec4c' : '#9db5a5'} fontSize="16" fontWeight="700">{d.v}%</text>
          </g>
        )
      })}
    </svg>
  )
}

export function LineChart() {
  const W = 600, H = 230, pl = 60, pr = 60, pt = 24, pb = 40, max = 70
  const x = (i: number) => pl + (i * (W - pl - pr)) / (percepcao.length - 1)
  const y = (v: number) => pt + (H - pt - pb) * (1 - v / max)
  const pts = percepcao.map((d, i) => `${x(i)},${y(d.v)}`).join(' ')
  const area = `${x(0)},${y(0)} ${pts} ${x(percepcao.length - 1)},${y(0)}`
  return (
    <svg viewBox={`0 0 ${W} ${H}`} preserveAspectRatio="xMidYMid meet">
      <defs>
        <linearGradient id="ar" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#a6ec4c" stopOpacity=".35" /><stop offset="1" stopColor="#a6ec4c" stopOpacity="0" /></linearGradient>
      </defs>
      {[0, 20, 40, 60].map(g => (
        <g key={g}>
          <line x1={pl} x2={W - pr} y1={y(g)} y2={y(g)} stroke="#15281e" strokeDasharray="3 5" />
          <text className="mono" x={pl - 8} y={y(g) + 4} textAnchor="end" fill="#4c6456" fontSize="11">{g}</text>
        </g>
      ))}
      <polygon className="fade" style={{ animationDelay: '1.2s' }} points={area} fill="url(#ar)" />
      <polyline className="draw" points={pts} fill="none" stroke="#a6ec4c" strokeWidth="3" strokeLinejoin="round" filter="url(#glow)" />
      {percepcao.map((d, i) => (
        <g key={d.label} className="fade" style={{ animationDelay: `${0.5 + i * 0.25}s` }}>
          <circle cx={x(i)} cy={y(d.v)} r={6} fill="#04060a" stroke={i === percepcao.length - 1 ? '#2f9b5a' : '#a6ec4c'} strokeWidth="3" />
          <text className="mono" x={x(i)} y={y(d.v) - 13} textAnchor="middle" fill="#e6edf6" fontSize="14" fontWeight="700">{d.v}%</text>
          <text x={x(i)} y={H - 14} textAnchor="middle" fill="#9db5a5" fontSize="12">{d.label}</text>
        </g>
      ))}
    </svg>
  )
}
