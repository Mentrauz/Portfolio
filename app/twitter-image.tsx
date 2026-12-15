import { ImageResponse } from 'next/og'

export const alt = 'Soumya Singh | AI Enthusiast & Web Developer'
export const size = { width: 1200, height: 630 }
export const contentType = 'image/png'

const SAGE = '#c9d5c0'
const PEACH = '#f0cdb8'
const TERRA = '#d98b6c'

// A sprig: leaves in pairs along a gently curved stem, starting at the flower.
function Sprig({ angle, length, scale = 1 }: { angle: number; length: number; scale?: number }) {
  const leaves = []
  const n = Math.floor(length / 46)
  for (let i = 1; i <= n; i++) {
    const x = 70 + i * 46
    const y = -Math.pow(i / n, 2) * 14
    const s = (1 - (i / n) * 0.45) * scale
    leaves.push(
      <g key={i} transform={`translate(${x} ${y})`}>
        <ellipse cx="0" cy="-20" rx={11 * s} ry={24 * s} fill={SAGE} fillOpacity="0.7" transform="rotate(-35 0 0)" />
        <ellipse cx="0" cy="20" rx={11 * s} ry={24 * s} fill={SAGE} fillOpacity="0.55" transform="rotate(35 0 0)" />
      </g>
    )
  }
  return (
    <g transform={`rotate(${angle})`}>
      <path d={`M 0 0 Q ${length / 2} 6 ${length} -14`} stroke="#b4c3aa" strokeOpacity="0.8" strokeWidth="3" fill="none" />
      {leaves}
      <ellipse cx={length + 14} cy="-17" rx={8 * scale} ry={18 * scale} fill={SAGE} fillOpacity="0.75" transform={`rotate(-80 ${length + 14} -17)`} />
    </g>
  )
}

function Flower() {
  const outer = [0, 45, 90, 135, 180, 225, 270, 315]
  const inner = [22.5, 67.5, 112.5, 157.5, 202.5, 247.5, 292.5, 337.5]
  return (
    <g>
      {outer.map((a) => (
        <ellipse key={`o${a}`} cx="0" cy="-78" rx="34" ry="74" fill={PEACH} fillOpacity="0.5" transform={`rotate(${a})`} />
      ))}
      {inner.map((a) => (
        <ellipse key={`i${a}`} cx="0" cy="-54" rx="24" ry="50" fill="#f5d9c8" fillOpacity="0.7" transform={`rotate(${a})`} />
      ))}
      <circle cx="0" cy="0" r="30" fill={TERRA} fillOpacity="0.28" />
      <circle cx="0" cy="0" r="18" fill={TERRA} fillOpacity="0.75" />
      <circle cx="-5" cy="-5" r="6" fill="#f0cdb8" fillOpacity="0.8" />
    </g>
  )
}

function Corner() {
  return (
    <g>
      <circle cx="80" cy="78" r="330" fill="url(#wash)" />
      <g transform="translate(80 78)">
        {Sprig({ angle: 8, length: 330 })}
        {Sprig({ angle: 78, length: 250, scale: 0.9 })}
        {Sprig({ angle: 42, length: 170, scale: 0.8 })}
        {Flower()}
      </g>
    </g>
  )
}

export default function Image() {
  return new ImageResponse(
    (
      <div
        style={{
          width: '100%',
          height: '100%',
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          justifyContent: 'center',
          background: '#faf7f2',
          fontFamily: 'sans-serif',
          position: 'relative',
        }}
      >
        <svg width="1200" height="630" viewBox="0 0 1200 630" style={{ position: 'absolute', top: 0, left: 0 }}>
          <defs>
            <radialGradient id="wash" cx="50%" cy="50%" r="50%">
              <stop offset="0%" stopColor="#f0cdb8" stopOpacity="0.35" />
              <stop offset="60%" stopColor="#f0cdb8" stopOpacity="0.1" />
              <stop offset="100%" stopColor="#f0cdb8" stopOpacity="0" />
            </radialGradient>
          </defs>
          {Corner()}
          <g transform="rotate(180 600 315)">
            {Corner()}
          </g>
        </svg>
        <div style={{ fontSize: 68, fontWeight: 500, color: '#2b2724', letterSpacing: -1, display: 'flex' }}>
          Soumya Singh
        </div>
        <div style={{ fontSize: 34, color: '#8a817a', marginTop: 16, display: 'flex' }}>
          AI Enthusiast & Web Developer
        </div>
        <div
          style={{
            position: 'absolute',
            bottom: 36,
            left: 0,
            width: 1200,
            justifyContent: 'center',
            fontSize: 18,
            color: '#c4bdb5',
            display: 'flex',
          }}
        >
          portfolio-mentrauzs-projects.vercel.app
        </div>
      </div>
    ),
    { ...size }
  )
}
