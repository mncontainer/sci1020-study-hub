import type { ErrorBarFigure, ExamFigure, HistogramFigure, LineFigure, SkewFigure, TableFigure } from '../../data/sampleFinals';

/*
 * Crisp, self-contained inline SVG figures for the Sample Finals.
 * All numbers come from the figure spec — the same spec feeds the Markdown grading packet.
 */

const INK = '#182026';
const MUTED = '#6c7781';
const GRID = '#e3ddd0';
const FONT = "'JetBrains Mono', monospace";

function niceMax(v: number) {
  if (v <= 5) return 5;
  if (v <= 10) return Math.ceil(v / 2) * 2;
  if (v <= 25) return Math.ceil(v / 5) * 5;
  return Math.ceil(v / 10) * 10;
}

function Histogram({ fig }: { fig: HistogramFigure }) {
  const W = 520;
  const H = 300;
  const m = { l: 56, r: 16, t: 16, b: 62 };
  const pw = W - m.l - m.r;
  const ph = H - m.t - m.b;
  const yMax = niceMax(Math.max(...fig.bins.map((b) => b.count)));
  const step = yMax <= 12 ? 2 : yMax <= 25 ? 5 : 10;
  const bw = pw / fig.bins.length;
  const y = (v: number) => m.t + ph - (v / yMax) * ph;
  const ticks = Array.from({ length: yMax / step + 1 }, (_, i) => i * step);
  const edges = fig.bins.map((b) => b.label.split(/[–-]/)[0]).concat(fig.bins[fig.bins.length - 1].label.split(/[–-]/)[1] ?? '');

  return (
    <svg viewBox={`0 0 ${W} ${H}`} role="img" aria-label={fig.title} className="exam-svg">
      {ticks.map((t) => (
        <g key={t}>
          <line x1={m.l} x2={W - m.r} y1={y(t)} y2={y(t)} stroke={GRID} />
          <text x={m.l - 8} y={y(t) + 4} textAnchor="end" fontSize="11" fill={MUTED} fontFamily={FONT}>
            {t}
          </text>
        </g>
      ))}
      {fig.bins.map((b, i) => (
        <g key={b.label}>
          <rect x={m.l + i * bw} y={y(b.count)} width={bw} height={m.t + ph - y(b.count)} fill="#99d5cf" stroke={INK} strokeWidth="1.2" />
          <text x={m.l + i * bw + bw / 2} y={y(b.count) - 6} textAnchor="middle" fontSize="12" fontWeight="700" fill={INK} fontFamily={FONT}>
            {b.count}
          </text>
        </g>
      ))}
      {edges.map((e, i) => (
        <text key={`${e}-${i}`} x={m.l + i * bw} y={m.t + ph + 16} textAnchor="middle" fontSize="11" fill={INK} fontFamily={FONT}>
          {e}
        </text>
      ))}
      <line x1={m.l} x2={W - m.r} y1={m.t + ph} y2={m.t + ph} stroke={INK} strokeWidth="1.5" />
      <line x1={m.l} x2={m.l} y1={m.t} y2={m.t + ph} stroke={INK} strokeWidth="1.5" />
      <text x={m.l + pw / 2} y={H - 22} textAnchor="middle" fontSize="12.5" fontWeight="600" fill={INK}>
        {fig.xLabel}
      </text>
      <text x={14} y={m.t + ph / 2} textAnchor="middle" fontSize="12.5" fontWeight="600" fill={INK} transform={`rotate(-90 14 ${m.t + ph / 2})`}>
        {fig.yLabel}
      </text>
    </svg>
  );
}

function SkewCurve({ fig }: { fig: SkewFigure }) {
  const W = 520;
  const H = 280;
  const m = { l: 30, r: 16, t: 26, b: 56 };
  const pw = W - m.l - m.r;
  const ph = H - m.t - m.b;
  const { shapeK: k, scaleTheta: th, xMax } = fig;
  const f = (x: number) => Math.pow(x, k - 1) * Math.exp(-x / th);
  const peak = f((k - 1) * th);
  const sx = (x: number) => m.l + (x / xMax) * pw;
  const sy = (v: number) => m.t + ph - (v / peak) * ph * 0.92;
  const N = 140;
  const pts = Array.from({ length: N + 1 }, (_, i) => {
    const x = (i / N) * xMax;
    return `${sx(x).toFixed(1)},${sy(f(x)).toFixed(1)}`;
  });
  const area = `M${sx(0)},${sy(0)} L${pts.join(' L')} L${sx(xMax)},${m.t + ph} Z`;
  const ticks = Array.from({ length: Math.floor(xMax / 2) + 1 }, (_, i) => i * 2);
  const colors = ['#1d4ed8', '#b45309', '#c2410c'];

  return (
    <svg viewBox={`0 0 ${W} ${H}`} role="img" aria-label={fig.title} className="exam-svg">
      <path d={area} fill="#dbeafe" stroke="none" />
      <polyline points={pts.join(' ')} fill="none" stroke={INK} strokeWidth="2" />
      {fig.markers.map((mk, i) => (
        <g key={mk.key}>
          <line x1={sx(mk.x)} x2={sx(mk.x)} y1={m.t + ph} y2={m.t - 4} stroke={colors[i % 3]} strokeWidth="2" strokeDasharray="5 4" />
          <rect x={sx(mk.x) - 9} y={m.t - 22} width="18" height="17" rx="4" fill={colors[i % 3]} />
          <text x={sx(mk.x)} y={m.t - 9} textAnchor="middle" fontSize="12" fontWeight="700" fill="#fff" fontFamily={FONT}>
            {mk.key}
          </text>
        </g>
      ))}
      <line x1={m.l} x2={W - m.r} y1={m.t + ph} y2={m.t + ph} stroke={INK} strokeWidth="1.5" />
      {ticks.map((t) => (
        <g key={t}>
          <line x1={sx(t)} x2={sx(t)} y1={m.t + ph} y2={m.t + ph + 5} stroke={INK} />
          <text x={sx(t)} y={m.t + ph + 18} textAnchor="middle" fontSize="11" fill={INK} fontFamily={FONT}>
            {t}
          </text>
        </g>
      ))}
      <text x={m.l + pw * 0.72} y={sy(f(xMax * 0.6)) - 14} textAnchor="middle" fontSize="11.5" fill={MUTED} fontStyle="italic">
        long tail →
      </text>
      <text x={m.l + pw / 2} y={H - 16} textAnchor="middle" fontSize="12.5" fontWeight="600" fill={INK}>
        {fig.xLabel}
      </text>
    </svg>
  );
}

function ErrorBars({ fig }: { fig: ErrorBarFigure }) {
  const panelW = 260;
  const W = Math.max(300, panelW * fig.panels.length + 60);
  const H = 300;
  const m = { l: 60, t: 20, b: 66 };
  const ph = H - m.t - m.b;
  const range = fig.yMax - fig.yMin;
  const y = (v: number) => m.t + ph - ((v - fig.yMin) / range) * ph;
  const step = range <= 50 ? 10 : 20;
  const ticks = Array.from({ length: Math.floor(range / step) + 1 }, (_, i) => fig.yMin + i * step);
  const useBars = fig.yMin === 0;
  const colors = ['#b45309', '#0f766e'];

  return (
    <svg viewBox={`0 0 ${W} ${H}`} role="img" aria-label={fig.title} className="exam-svg">
      {ticks.map((t) => (
        <g key={t}>
          <line x1={m.l} x2={W - 10} y1={y(t)} y2={y(t)} stroke={GRID} />
          <text x={m.l - 8} y={y(t) + 4} textAnchor="end" fontSize="11" fill={MUTED} fontFamily={FONT}>
            {t}
          </text>
        </g>
      ))}
      <line x1={m.l} x2={m.l} y1={m.t} y2={m.t + ph} stroke={INK} strokeWidth="1.5" />
      <line x1={m.l} x2={W - 10} y1={m.t + ph} y2={m.t + ph} stroke={INK} strokeWidth="1.5" />
      {fig.yMin > 0 ? (
        <path d={`M${m.l - 6},${m.t + ph - 4} l12,-5 M${m.l - 6},${m.t + ph + 2} l12,-5`} stroke={INK} strokeWidth="1.4" />
      ) : null}
      {fig.panels.map((p, pi) => {
        const x0 = m.l + 14 + pi * panelW;
        const slot = (panelW - 28) / p.bars.length;
        return (
          <g key={p.title}>
            {pi > 0 ? <line x1={x0 - 14} x2={x0 - 14} y1={m.t} y2={m.t + ph} stroke={GRID} strokeDasharray="4 4" /> : null}
            <text x={x0 + (panelW - 28) / 2} y={m.t + 12} textAnchor="middle" fontSize="12" fontWeight="700" fill={INK}>
              {p.title} · {p.p}
            </text>
            {p.bars.map((b, bi) => {
              const cx = x0 + slot * bi + slot / 2;
              const c = colors[bi % 2];
              return (
                <g key={b.label}>
                  {useBars ? (
                    <rect x={cx - slot * 0.28} y={y(b.mean)} width={slot * 0.56} height={m.t + ph - y(b.mean)} fill={c} opacity="0.28" stroke={c} />
                  ) : null}
                  <line x1={cx} x2={cx} y1={y(b.high)} y2={y(b.low)} stroke={INK} strokeWidth="1.8" />
                  <line x1={cx - 9} x2={cx + 9} y1={y(b.high)} y2={y(b.high)} stroke={INK} strokeWidth="1.8" />
                  <line x1={cx - 9} x2={cx + 9} y1={y(b.low)} y2={y(b.low)} stroke={INK} strokeWidth="1.8" />
                  <circle cx={cx} cy={y(b.mean)} r="5.5" fill={c} stroke={INK} strokeWidth="1.2" />
                  <text x={cx + 13} y={y(b.mean) + 4} fontSize="11" fontWeight="700" fill={INK} fontFamily={FONT}>
                    {b.mean}
                  </text>
                  <text x={cx} y={m.t + ph + 16} textAnchor="middle" fontSize="11.5" fill={INK}>
                    {b.label}
                  </text>
                </g>
              );
            })}
            <text x={x0 + (panelW - 28) / 2} y={m.t + ph + 34} textAnchor="middle" fontSize="11" fill={MUTED} fontFamily={FONT}>
              {p.n}
            </text>
          </g>
        );
      })}
      <text x={16} y={m.t + ph / 2} textAnchor="middle" fontSize="12.5" fontWeight="600" fill={INK} transform={`rotate(-90 16 ${m.t + ph / 2})`}>
        {fig.yLabel}
      </text>
      <text x={W / 2} y={H - 8} textAnchor="middle" fontSize="11" fill={MUTED}>
        Error bars: {fig.errorLabel}
      </text>
    </svg>
  );
}

function LineChart({ fig }: { fig: LineFigure }) {
  const W = 520;
  const H = 290;
  const m = { l: 56, r: 20, t: 40, b: 52 };
  const pw = W - m.l - m.r;
  const ph = H - m.t - m.b;
  const xs = Array.from(new Set(fig.series.flatMap((s) => s.points.map(([x]) => x)))).sort((a, b) => a - b);
  const xMin = xs[0];
  const xMax = xs[xs.length - 1];
  const sx = (x: number) => m.l + ((x - xMin) / (xMax - xMin)) * pw;
  const sy = (v: number) => m.t + ph - ((v - fig.yMin) / (fig.yMax - fig.yMin)) * ph;
  const step = fig.yMax - fig.yMin <= 30 ? 5 : 10;
  const ticks = Array.from({ length: Math.floor((fig.yMax - fig.yMin) / step) + 1 }, (_, i) => fig.yMin + i * step);

  return (
    <svg viewBox={`0 0 ${W} ${H}`} role="img" aria-label={fig.title} className="exam-svg">
      {ticks.map((t) => (
        <g key={t}>
          <line x1={m.l} x2={W - m.r} y1={sy(t)} y2={sy(t)} stroke={GRID} />
          <text x={m.l - 8} y={sy(t) + 4} textAnchor="end" fontSize="11" fill={MUTED} fontFamily={FONT}>
            {t}
          </text>
        </g>
      ))}
      <line x1={m.l} x2={W - m.r} y1={m.t + ph} y2={m.t + ph} stroke={INK} strokeWidth="1.5" />
      <line x1={m.l} x2={m.l} y1={m.t} y2={m.t + ph} stroke={INK} strokeWidth="1.5" />
      {xs.map((x) => (
        <text key={x} x={sx(x)} y={m.t + ph + 17} textAnchor="middle" fontSize="11" fill={INK} fontFamily={FONT}>
          {x}
        </text>
      ))}
      {fig.series.map((s, si) => (
        <g key={s.name}>
          <polyline
            points={s.points.map(([x, v]) => `${sx(x)},${sy(v)}`).join(' ')}
            fill="none"
            stroke={s.color}
            strokeWidth="2.5"
            strokeDasharray={s.dashed ? '7 5' : undefined}
          />
          {s.points.map(([x, v]) => (
            <g key={x}>
              <circle cx={sx(x)} cy={sy(v)} r="4.5" fill={s.dashed ? '#fff' : s.color} stroke={s.color} strokeWidth="2" />
              <text x={sx(x)} y={sy(v) + (si === 0 ? 18 : -10)} textAnchor="middle" fontSize="10.5" fontWeight="700" fill={s.color} fontFamily={FONT}>
                {v}
              </text>
            </g>
          ))}
          <line x1={m.l + 8 + si * 190} x2={m.l + 36 + si * 190} y1={14} y2={14} stroke={s.color} strokeWidth="2.5" strokeDasharray={s.dashed ? '7 5' : undefined} />
          <text x={m.l + 42 + si * 190} y={18} fontSize="11.5" fill={INK}>
            {s.name}
          </text>
        </g>
      ))}
      <text x={m.l + pw / 2} y={H - 12} textAnchor="middle" fontSize="12.5" fontWeight="600" fill={INK}>
        {fig.xLabel}
      </text>
      <text x={14} y={m.t + ph / 2} textAnchor="middle" fontSize="12.5" fontWeight="600" fill={INK} transform={`rotate(-90 14 ${m.t + ph / 2})`}>
        {fig.yLabel}
      </text>
    </svg>
  );
}

function DataTable({ fig }: { fig: TableFigure }) {
  return (
    <div className="exam-table-wrap">
      <table className="exam-table">
        <thead>
          <tr>
            {fig.headers.map((h) => (
              <th key={h}>{h}</th>
            ))}
          </tr>
        </thead>
        <tbody>
          {fig.rows.map((r, i) => (
            <tr key={i}>
              {r.map((c, j) => (
                <td key={j}>{c}</td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export function ExamFigureView({ fig }: { fig: ExamFigure }) {
  return (
    <figure className="exam-figure">
      <figcaption className="exam-figure-title">{fig.title}</figcaption>
      {fig.kind === 'histogram' ? <Histogram fig={fig} /> : null}
      {fig.kind === 'skew' ? <SkewCurve fig={fig} /> : null}
      {fig.kind === 'errorbars' ? <ErrorBars fig={fig} /> : null}
      {fig.kind === 'line' ? <LineChart fig={fig} /> : null}
      {fig.kind === 'table' ? <DataTable fig={fig} /> : null}
      <p className="exam-figure-caption">{fig.caption}</p>
    </figure>
  );
}
