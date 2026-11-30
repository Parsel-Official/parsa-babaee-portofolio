"use client";

import {
  CartesianGrid,
  Line,
  LineChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";

type ChartData = {
  label: string;
  value: number;
};

type StatChartProps = {
  title: string;
  description: string;
  unit?: string;
  data: ChartData[];
};

export function StatChart({
  title,
  description,
  unit,
  data,
}: StatChartProps) {
  const hasData = data.length > 0;

  return (
    <article className="rounded-[var(--radius-lg)] border border-border bg-surface p-6">
      <div className="flex items-start justify-between gap-4">
        <div>
          <h3 className="text-lg font-semibold">{title}</h3>

          <p className="mt-1 text-sm text-muted-foreground">
            {description}
          </p>
        </div>

        {unit && (
          <span className="rounded-full border border-border-subtle bg-surface-muted px-3 py-1 text-xs text-muted-foreground">
            {unit}
          </span>
        )}
      </div>

      <div className="mt-8 h-64">
        {hasData ? (
          <ResponsiveContainer width="100%" height="100%">
            <LineChart
              data={data}
              margin={{
                top: 8,
                right: 8,
                left: 0,
                bottom: 8,
              }}
            >
              <CartesianGrid
                stroke="var(--border-subtle)"
                strokeDasharray="3 3"
              />

              <XAxis
                dataKey="label"
                tick={{
                  fill: "var(--muted-foreground)",
                  fontSize: 12,
                }}
                axisLine={false}
                tickLine={false}
              />

              <YAxis
                tick={{
                  fill: "var(--muted-foreground)",
                  fontSize: 12,
                }}
                axisLine={false}
                tickLine={false}
                width={40}
              />

              <Tooltip
                contentStyle={{
                  backgroundColor: "var(--surface-elevated)",
                  border: "1px solid var(--border)",
                  borderRadius: "var(--radius-md)",
                  color: "var(--foreground)",
                }}
              />

              <Line
                type="monotone"
                dataKey="value"
                stroke="var(--accent)"
                strokeWidth={2}
                dot={false}
                activeDot={{ r: 5 }}
              />
            </LineChart>
          </ResponsiveContainer>
        ) : (
          <div className="flex h-full items-center justify-center rounded-[var(--radius-md)] border border-border-subtle bg-background/40">
            <div className="text-center">
              <div className="mx-auto flex size-12 items-center justify-center rounded-full border border-border text-sm text-muted-foreground">
                —
              </div>

              <p className="mt-3 text-sm text-muted-foreground">
                هنوز داده‌ای برای نمایش وجود ندارد
              </p>

              <p className="mt-1 text-xs text-muted-foreground">
                منبع آماری هنوز متصل نشده است
              </p>
            </div>
          </div>
        )}
      </div>
    </article>
  );
}