import { ImageResponse } from 'next/og'

export const alt = 'Soinix Growth Technologies: Modern Distribution Infrastructure across Paid, Direct and Organic'
export const size = { width: 1200, height: 630 }
export const contentType = 'image/png'

const INK = '#090b0a'
const PRIMARY = '#006258'
const PAPER = '#ffffff'
const MUTED = '#5c635f'

export default function OpengraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: '100%',
          height: '100%',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'space-between',
          padding: '72px 80px',
          background: PAPER,
          color: INK,
          borderTop: `16px solid ${PRIMARY}`,
        }}
      >
        <div style={{ display: 'flex', fontSize: 26, letterSpacing: 4, textTransform: 'uppercase', color: MUTED }}>
          Soinix Growth Technologies
        </div>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 28 }}>
          <div style={{ display: 'flex', fontSize: 84, fontWeight: 600, lineHeight: 1.02, letterSpacing: -2 }}>
            Modern Distribution Infrastructure
          </div>
          <div style={{ display: 'flex', fontSize: 32, color: MUTED }}>
            For financial services and relationship-driven B2B firms.
          </div>
        </div>
        <div style={{ display: 'flex', gap: 20, fontSize: 30 }}>
          {['Paid', 'Direct', 'Organic'].map((label) => (
            <div
              key={label}
              style={{ display: 'flex', padding: '12px 28px', border: `2px solid ${INK}`, borderRadius: 999 }}
            >
              {label} Distribution
            </div>
          ))}
        </div>
      </div>
    ),
    size,
  )
}
