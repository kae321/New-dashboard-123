import React, { useState, useRef } from "react";

interface DataPoint {
  label: string;
  value: number;
  value2?: number; // for comparison (e.g., expenses)
}

interface CustomChartProps {
  data: DataPoint[];
  height?: number;
  type?: "line" | "area" | "bar" | "compare";
  color1?: string;
  color2?: string;
  label1?: string;
  label2?: string;
  yUnit?: string;
}

export default function CustomChart({
  data,
  height = 160,
  type = "line",
  color1 = "#5FA98A", // primary green/mint
  color2 = "#D3808C", // danger/rose
  label1 = "Value",
  label2 = "Comparison",
  yUnit = ""
}: CustomChartProps) {
  const [hoverIndex, setHoverIndex] = useState<number | null>(null);
  const [tooltipPos, setTooltipPos] = useState({ x: 0, y: 0 });
  const containerRef = useRef<SVGSVGElement>(null);

  if (!data || data.length === 0) return null;

  const padding = { top: 20, right: 30, bottom: 25, left: 50 };
  const chartWidth = 600;
  const chartHeight = height;

  const xMax = chartWidth - padding.left - padding.right;
  const yMax = chartHeight - padding.top - padding.bottom;

  // Find boundaries
  const values1 = data.map((d) => d.value);
  const values2 = data.map((d) => d.value2 || 0);
  const allValues = [...values1, ...(type === "compare" ? values2 : [])];
  const maxVal = Math.max(...allValues, 100) * 1.1;
  const minVal = Math.min(...allValues, 0);
  const valueRange = maxVal - minVal;

  const points = data.map((d, index) => {
    const x = padding.left + (index / (data.length - 1)) * xMax;
    const y = padding.top + yMax - ((d.value - minVal) / valueRange) * yMax;
    return { x, y, label: d.label, val: d.value };
  });

  const points2 = data.map((d, index) => {
    const x = padding.left + (index / (data.length - 1)) * xMax;
    const y = padding.top + yMax - (((d.value2 || 0) - minVal) / valueRange) * yMax;
    return { x, y, label: d.label, val: d.value2 || 0 };
  });

  const getLinePath = (pts: { x: number; y: number }[]) => {
    return pts.reduce((path, p, i) => (i === 0 ? `M ${p.x} ${p.y}` : `${path} L ${p.x} ${p.y}`), "");
  };

  const getAreaPath = (pts: { x: number; y: number }[]) => {
    if (pts.length === 0) return "";
    const line = getLinePath(pts);
    return `${line} L ${pts[pts.length - 1].x} ${padding.top + yMax} L ${pts[0].x} ${padding.top + yMax} Z`;
  };

  const handleMouseMove = (e: React.MouseEvent<SVGSVGElement, MouseEvent>) => {
    if (!containerRef.current) return;
    const rect = containerRef.current.getBoundingClientRect();
    const clientX = e.clientX - rect.left;
    const ratio = (clientX - padding.left) / xMax;
    let index = Math.round(ratio * (data.length - 1));
    index = Math.max(0, Math.min(data.length - 1, index));

    setHoverIndex(index);

    // Calculate hover position for tooltip
    const pt = points[index];
    setTooltipPos({
      x: (pt.x / chartWidth) * rect.width,
      y: (pt.y / chartHeight) * rect.height
    });
  };

  return (
    <div className="relative w-full">
      <svg
        ref={containerRef}
        viewBox={`0 0 ${chartWidth} ${chartHeight}`}
        className="w-full h-auto select-none overflow-visible"
        onMouseMove={handleMouseMove}
        onMouseLeave={() => setHoverIndex(null)}
      >
        {/* Gradients */}
        <defs>
          <linearGradient id="chart-area-grad" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor={color1} stopOpacity="0.18" />
            <stop offset="100%" stopColor={color1} stopOpacity="0.00" />
          </linearGradient>
          <linearGradient id="chart-area-grad2" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor={color2} stopOpacity="0.12" />
            <stop offset="100%" stopColor={color2} stopOpacity="0.00" />
          </linearGradient>
        </defs>

        {/* Fine background gridlines */}
        {[0, 0.25, 0.5, 0.75, 1].map((ratio, i) => {
          const y = padding.top + ratio * yMax;
          const val = maxVal - ratio * valueRange;
          return (
            <g key={i} className="opacity-40 dark:opacity-20">
              <line
                x1={padding.left}
                y1={y}
                x2={chartWidth - padding.right}
                y2={y}
                stroke="currentColor"
                strokeWidth="0.5"
                strokeDasharray="2,3"
                className="text-neutral-300 dark:text-neutral-700"
              />
              <text
                x={padding.left - 8}
                y={y + 4}
                className="font-mono text-[9px] fill-neutral-400 dark:fill-neutral-500 text-right"
                textAnchor="end"
              >
                {yUnit}{val >= 100000 ? `${(val / 100000).toFixed(1)}L` : val.toFixed(0)}
              </text>
            </g>
          );
        })}

        {/* X axis labels */}
        {data.map((d, i) => {
          if (data.length > 8 && i % 2 !== 0 && i !== data.length - 1) return null; // skip labels to avoid overlapping
          const x = padding.left + (i / (data.length - 1)) * xMax;
          return (
            <text
              key={i}
              x={x}
              y={chartHeight - 6}
              className="font-mono text-[9px] fill-neutral-400 dark:fill-neutral-500 text-center"
              textAnchor="middle"
            >
              {d.label}
            </text>
          );
        })}

        {/* Render area under line for area or compare views */}
        {(type === "area" || type === "compare") && (
          <>
            <path d={getAreaPath(points)} fill="url(#chart-area-grad)" />
            {type === "compare" && <path d={getAreaPath(points2)} fill="url(#chart-area-grad2)" />}
          </>
        )}

        {/* Render comparison lines */}
        {type === "compare" && (
          <path
            d={getLinePath(points2)}
            fill="none"
            stroke={color2}
            strokeWidth="1.5"
            strokeDasharray="4,3"
            className="transition-all duration-300"
          />
        )}

        {/* Main trend line */}
        <path
          d={getLinePath(points)}
          fill="none"
          stroke={color1}
          strokeWidth="2.25"
          strokeLinecap="round"
          className="transition-all duration-300"
        />

        {/* Hover guidance line */}
        {hoverIndex !== null && (
          <line
            x1={points[hoverIndex].x}
            y1={padding.top}
            x2={points[hoverIndex].x}
            y2={padding.top + yMax}
            stroke="currentColor"
            strokeWidth="0.75"
            className="text-neutral-300 dark:text-neutral-700 opacity-60"
          />
        )}

        {/* Data points */}
        {points.map((p, i) => {
          const isHovered = hoverIndex === i;
          return (
            <g key={i}>
              <circle
                cx={p.x}
                cy={p.y}
                r={isHovered ? 5 : 2}
                fill={color1}
                stroke={isHovered ? "var(--color-neutral-100)" : "none"}
                strokeWidth="1.5"
                className="transition-all duration-150 cursor-pointer"
              />
              {type === "compare" && (
                <circle
                  cx={points2[i].x}
                  cy={points2[i].y}
                  r={isHovered ? 5 : 2}
                  fill={color2}
                  stroke={isHovered ? "var(--color-neutral-100)" : "none"}
                  strokeWidth="1.5"
                  className="transition-all duration-150 cursor-pointer"
                />
              )}
            </g>
          );
        })}
      </svg>

      {/* HTML absolute tooltip floating over container */}
      {hoverIndex !== null && (
        <div
          className="absolute pointer-events-none bg-neutral-900/95 dark:bg-neutral-950/95 text-neutral-100 border border-neutral-800 rounded-lg p-2.5 shadow-xl text-xs flex flex-col gap-1 z-35 animate-fade-in"
          style={{
            left: `${tooltipPos.x + 12}px`,
            top: `${tooltipPos.y - 45}px`,
            transform: "translateY(-50%)",
            minWidth: "120px"
          }}
        >
          <div className="font-mono text-[9.5px] text-neutral-400 font-medium">
            {data[hoverIndex].label}
          </div>
          <div className="flex items-center justify-between gap-4 font-sans font-semibold">
            <span className="flex items-center gap-1.5 text-neutral-300">
              <span className="w-1.5 h-1.5 rounded-full" style={{ backgroundColor: color1 }}></span>
              {label1}
            </span>
            <span className="font-mono text-neutral-100">
              {yUnit}{data[hoverIndex].value >= 100000
                ? `${(data[hoverIndex].value / 100000).toFixed(2)}L`
                : data[hoverIndex].value.toLocaleString()}
            </span>
          </div>
          {type === "compare" && data[hoverIndex].value2 !== undefined && (
            <div className="flex items-center justify-between gap-4 font-sans font-semibold border-t border-neutral-800 pt-1 mt-1">
              <span className="flex items-center gap-1.5 text-neutral-300">
                <span className="w-1.5 h-1.5 rounded-full" style={{ backgroundColor: color2 }}></span>
                {label2}
              </span>
              <span className="font-mono text-neutral-100">
                {yUnit}{data[hoverIndex].value2! >= 100000
                  ? `${(data[hoverIndex].value2! / 100000).toFixed(2)}L`
                  : data[hoverIndex].value2!.toLocaleString()}
              </span>
            </div>
          )}
        </div>
      )}
    </div>
  );
}
