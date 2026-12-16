import { ImageResponse } from 'next/og';

export const dynamic = 'force-static';
export const alt = 'Keenan Carroll — AI engineer and AI contractor for hire';
export const size = { width: 1200, height: 630 };
export const contentType = 'image/png';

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
          background: 'radial-gradient(circle at 15% 0%, #1C2E66 0%, #0A0F1E 50%, #05070C 100%)',
          color: '#ECEFF6',
          fontFamily: 'sans-serif',
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', gap: 20 }}>
          <div
            style={{
              width: 64,
              height: 64,
              borderRadius: 14,
              background: 'rgba(255,255,255,0.06)',
              border: '1px solid rgba(255,255,255,0.16)',
              color: '#B6C4FF',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              fontSize: 28,
              fontWeight: 700,
            }}
          >
            KC
          </div>
          <div style={{ fontSize: 30, color: '#A4ABBC', letterSpacing: 4 }}>KEENAN CARROLL · AI ENGINEER &amp; CONTRACTOR</div>
        </div>
        <div style={{ display: 'flex', flexDirection: 'column' }}>
          <div style={{ fontSize: 76, fontWeight: 700, lineHeight: 1.05 }}>One AI engineer.</div>
          <div style={{ fontSize: 76, fontWeight: 700, lineHeight: 1.05, color: '#A9B8FF' }}>A team&apos;s worth of output.</div>
        </div>
        <div style={{ fontSize: 28, color: '#A4ABBC' }}>
          Contract AI engineering · Agents · RAG · Automation — Raleigh, NC &amp; remote
        </div>
      </div>
    ),
    size,
  );
}
