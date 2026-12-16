import { ImageResponse } from 'next/og';

export const dynamic = 'force-static';
export const alt = 'Keenan Carroll — AI consulting for small businesses';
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
          background: 'radial-gradient(circle at 85% 15%, #1E4470 0%, #0B1F3A 55%, #08162A 100%)',
          color: '#E8E4DC',
          fontFamily: 'sans-serif',
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', gap: 20 }}>
          <div
            style={{
              width: 64,
              height: 64,
              borderRadius: 14,
              background: 'linear-gradient(135deg, #DBA84A, #C9963A)',
              color: '#0B1F3A',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              fontSize: 28,
              fontWeight: 700,
            }}
          >
            KC
          </div>
          <div style={{ fontSize: 30, color: '#A8A49C', letterSpacing: 4 }}>KEENAN CARROLL · AI CONSULTING</div>
        </div>
        <div style={{ display: 'flex', flexDirection: 'column' }}>
          <div style={{ fontSize: 76, fontWeight: 700, lineHeight: 1.05 }}>Put AI to work</div>
          <div style={{ fontSize: 76, fontWeight: 700, lineHeight: 1.05 }}>in your business.</div>
          <div style={{ fontSize: 76, fontWeight: 700, lineHeight: 1.05, color: '#DBA84A' }}>Not just in a chat box.</div>
        </div>
        <div style={{ fontSize: 28, color: '#A8A49C' }}>
          Audits · Automation · AI agents · Team training — Raleigh, NC &amp; remote
        </div>
      </div>
    ),
    size,
  );
}
