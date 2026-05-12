'use client';

interface RiskGaugeProps {
  percent: number;
  size?: number;
}

export default function RiskGauge({ percent, size = 100 }: RiskGaugeProps) {
  const strokeWidth = 8;
  const radius = (size - strokeWidth) / 2;
  const circumference = 2 * Math.PI * radius;
  const offset = circumference * (1 - percent / 100);
  const center = size / 2;

  const color =
    percent >= 70 ? '#ef4444' : percent >= 40 ? '#f59e0b' : '#22c55e';
  const bgColor =
    percent >= 70 ? '#fecaca' : percent >= 40 ? '#fef3c7' : '#dcfce7';
  const label = percent >= 70 ? '高风险' : percent >= 40 ? '中风险' : '低风险';

  return (
    <div className="flex flex-col items-center gap-1">
      <svg width={size} height={size} className="transform -rotate-90">
        {/* Background circle */}
        <circle
          cx={center}
          cy={center}
          r={radius}
          fill="none"
          stroke={bgColor}
          strokeWidth={strokeWidth}
        />
        {/* Progress arc */}
        <circle
          cx={center}
          cy={center}
          r={radius}
          fill="none"
          stroke={color}
          strokeWidth={strokeWidth}
          strokeLinecap="round"
          strokeDasharray={circumference}
          strokeDashoffset={offset}
          style={{ transition: 'stroke-dashoffset 0.6s ease' }}
        />
      </svg>
      {/* Center text */}
      <div
        className="absolute flex flex-col items-center justify-center"
        style={{ width: size, height: size }}
      >
        <span className="text-lg font-bold" style={{ color }}>
          {percent}%
        </span>
        <span className="text-[10px]" style={{ color }}>
          {label}
        </span>
      </div>
    </div>
  );
}
