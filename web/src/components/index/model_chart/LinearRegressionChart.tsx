interface Point {
  x: number;
  y: number;
}

interface LinearRegressionChartProps {
  data?: Point[];
  height?: number | string; // number = px, or e.g. "50%"
  width?: number | string;
  axisColor?: string;
  targetColor?: string;
  lineColor?: string;
  animate?: boolean; // true = draw the line; false = move it back
  duration?: number; // milliseconds
}

const SAMPLE_DATA: Point[] = [
  { x: 1, y: 2 },
  { x: 2, y: 3.5 },
  { x: 3, y: 3 },
  { x: 4, y: 5 },
  { x: 5, y: 4.8 },
  { x: 6, y: 7 },
  { x: 7, y: 6.5 },
  { x: 8, y: 8.5 },
];

const REDUCED_MOTION_CSS = `
  @media (prefers-reduced-motion: reduce) {
    .regression-line { transition: none !important; }
  }
`;

// Least squares fit: y = slope * x + intercept
function fitLine(data: Point[]) {
  const n = data.length;
  const meanX = data.reduce((sum, p) => sum + p.x, 0) / n;
  const meanY = data.reduce((sum, p) => sum + p.y, 0) / n;

  const top = data.reduce((sum, p) => sum + (p.x - meanX) * (p.y - meanY), 0);
  const bottom = data.reduce((sum, p) => sum + (p.x - meanX) ** 2, 0);

  const slope = bottom === 0 ? 0 : top / bottom;
  return { slope, intercept: meanY - slope * meanX };
}

export default function LinearRegressionChart({
  data = SAMPLE_DATA,
  height = 200,
  width = 200,
  axisColor,
  targetColor,
  lineColor,
  animate = false,
  duration = 1,
}: LinearRegressionChartProps) {
  const { slope, intercept } = fitLine(data);
  const predict = (x: number) => slope * x + intercept;

  const xs = data.map((p) => p.x);
  const minX = Math.min(...xs);
  const maxX = Math.max(...xs);

  // Include the line's ends so it never leaves the chart
  const ys = [...data.map((p) => p.y), predict(minX), predict(maxX)];
  const minY = Math.min(...ys);
  const maxY = Math.max(...ys);

  // Map data values to percentages, with 5% padding on each side
  const scale = (v: number, min: number, max: number) =>
    max === min ? 50 : 5 + ((v - min) / (max - min)) * 90;

  const toX = (x: number) => `${scale(x, minX, maxX)}%`;
  const toY = (y: number) => `${100 - scale(y, minY, maxY)}%`; // SVG y goes down

  return (
    <div className="relative" style={{ height, width }}>
      <style>{REDUCED_MOTION_CSS}</style>
      <svg className="absolute inset-0 h-full w-full overflow-visible">
        {/* axes */}
        <g
          className="stroke-border"
          style={{ stroke: axisColor }}
          strokeWidth={2}
          strokeLinecap="round"
        >
          <line x1="0" y1="0" x2="0" y2="100%" />
          <line x1="0" y1="100%" x2="100%" y2="100%" />
        </g>

        {data.length > 0 && (
          <>
            {/* prediction: the dash slides in when animate is true, out when false */}
            <line
              x1={toX(minX)}
              y1={toY(predict(minX))}
              x2={toX(maxX)}
              y2={toY(predict(maxX))}
              className="regression-line stroke-foreground"
              strokeWidth={2}
              strokeLinecap="round"
              pathLength={1}
              strokeDasharray="1 2"
              style={{
                stroke: lineColor,
                // 1.1 (not 1) also keeps the round line cap hidden
                strokeDashoffset: animate ? 0 : 1.1,
                transition: `stroke-dashoffset ${duration * 1000}ms ease-in-out`,
              }}
            />

            {/* targets */}
            {data.map((p, i) => (
              <circle
                key={i}
                cx={toX(p.x)}
                cy={toY(p.y)}
                r={5}
                className="stroke-accent fill-none"
                strokeWidth={2.5}
                style={{
                  stroke: targetColor,
                }}
              />
            ))}
          </>
        )}
      </svg>
    </div>
  );
}
