'use client';

interface RiskTrendChartProps {
  data: { date: string; percent: number }[];
}

export default function RiskTrendChart({ data }: RiskTrendChartProps) {
  if (data.length < 2) return null;

  const padding = { top: 12, right: 12, bottom: 24, left: 32 };
  const width = 280;
  const height = 120;
  const chartW = width - padding.left - padding.right;
  const chartH = height - padding.top - padding.bottom;

  const maxY = Math.max(...data.map((d) => d.percent), 100);
  const minY = Math.min(...data.map((d) => d.percent), 0);
  const rangeY = maxY - minY || 1;

  const points = data.map((d, i) => ({
    x: padding.left + (i / (data.length - 1)) * chartW,
    y: padding.top + chartH - ((d.percent - minY) / rangeY) * chartH,
    ...d,
  }));

  const polyline = points.map((p) => `${p.x},${p.y}`).join(' ');
  const areaPath = `M ${points[0].x},${padding.top + chartH} ${points.map((p) => `L ${p.x},${p.y}`).join(' ')} L ${points[points.length - 1].x},${padding.top + chartH} Z`;

  // Color based on latest percent
  const latest = data[data.length - 1].percent;
  const color = latest >= 70 ? '#ef4444' : latest >= 40 ? '#f59e0b' : '#22c55e';

  return (
    <div className="mt-3">
      <h4 className="text-[11px] font-medium text-slate-600 mb-1">风险趋势</h4>
      <svg width={width} height={height} className="w-full" viewBox={`0 0 ${width} ${height}`} preserveAspectRatio="xMidYMid meet">
        {/* Grid lines */}
        {[0, 0.25, 0.5, 0.75, 1].map((frac) => {
          const y = padding.top + chartH * (1 - frac);
          const val = Math.round(minY + rangeY * frac);
          return (
            <g key={frac}>
              <line x1={padding.left} x2={width - padding.right} y1={y} y2={y} stroke="#e2e8f0" strokeWidth="0.5" />
              <text x={padding.left - 4} y={y + 3} textAnchor="end" className="text-[9px]" fill="#94a3b8">{val}</text>
            </g>
          );
        })}

        {/* Area fill */}
        <path d={areaPath} fill={color} opacity="0.1" />

        {/* Line */}
        <polyline points={polyline} fill="none" stroke={color} strokeWidth="2" strokeLinejoin="round" />

        {/* Dots */}
        {points.map((p, i) => (
          <circle key={i} cx={p.x} cy={p.y} r="3" fill="white" stroke={color} strokeWidth="1.5" />
        ))}

        {/* X labels */}
        {points.map((p, i) => (
          <text key={i} x={p.x} y={height - 4} textAnchor="middle" className="text-[9px]" fill="#94a3b8">
            {p.date.slice(5)}
          </text>
        ))}
      </svg>
    </div>
  );
}
