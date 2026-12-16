// Fixed scene behind the page: three slow aurora fields in cool hues, a dot grid that
// fades out below the hero, and a few glints that flash now and then. Pure CSS, no canvas;
// html.fx turns the motion on and reduced-motion leaves it still.

// Deterministic positions (no Math.random, so server and client render the same markup).
const GLINTS: { x: number; y: number; d: number; t: number }[] = [
  { x: 8, y: 14, d: 9, t: 0.4 },
  { x: 22, y: 34, d: 11, t: 3.1 },
  { x: 37, y: 9, d: 8, t: 5.6 },
  { x: 51, y: 27, d: 12, t: 1.8 },
  { x: 64, y: 12, d: 10, t: 7.2 },
  { x: 78, y: 31, d: 9, t: 2.5 },
  { x: 91, y: 18, d: 13, t: 6.3 },
  { x: 14, y: 62, d: 12, t: 8.4 },
  { x: 33, y: 78, d: 10, t: 4.2 },
  { x: 58, y: 66, d: 14, t: 9.1 },
  { x: 72, y: 84, d: 11, t: 0.9 },
  { x: 87, y: 58, d: 9, t: 5.0 },
  { x: 45, y: 46, d: 15, t: 10.6 },
  { x: 96, y: 76, d: 12, t: 3.7 },
];

export default function Backdrop() {
  return (
    <div className="backdrop" aria-hidden="true">
      <div className="aurora aurora-1" />
      <div className="aurora aurora-2" />
      <div className="aurora aurora-3" />
      <div className="backdrop-grid" />
      {GLINTS.map((g, i) => (
        <span
          key={i}
          className="glint"
          style={{ left: `${g.x}%`, top: `${g.y}%`, ['--d' as string]: `${g.d}s`, ['--t' as string]: `${g.t}s` }}
        />
      ))}
    </div>
  );
}
