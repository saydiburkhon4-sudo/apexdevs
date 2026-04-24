"use client";

import { Area, AreaChart, CartesianGrid, ResponsiveContainer, Tooltip, XAxis, YAxis } from "recharts";

type Point = {
  date: string;
  pageviews: number;
  uniques: number;
  ctaClicks: number;
  formSubmits: number;
};

export function TrafficChart({ data }: { data: Point[] }) {
  return (
    <div className="h-72 w-full">
      <ResponsiveContainer width="100%" height="100%">
        <AreaChart data={data} margin={{ top: 10, right: 10, bottom: 0, left: -10 }}>
          <defs>
            <linearGradient id="pv" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#01fefa" stopOpacity={0.35} />
              <stop offset="100%" stopColor="#01fefa" stopOpacity={0} />
            </linearGradient>
            <linearGradient id="uq" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#a78bfa" stopOpacity={0.3} />
              <stop offset="100%" stopColor="#a78bfa" stopOpacity={0} />
            </linearGradient>
          </defs>
          <CartesianGrid stroke="#27272a" strokeDasharray="3 3" vertical={false} />
          <XAxis
            dataKey="date"
            stroke="#52525b"
            tick={{ fontSize: 11, fill: "#a1a1aa" }}
            tickFormatter={(v: string) => v.slice(5)}
          />
          <YAxis stroke="#52525b" tick={{ fontSize: 11, fill: "#a1a1aa" }} allowDecimals={false} />
          <Tooltip
            contentStyle={{
              background: "#09090b",
              border: "1px solid #27272a",
              borderRadius: 6,
              fontSize: 12,
            }}
            labelStyle={{ color: "#e4e4e7" }}
          />
          <Area
            type="monotone"
            dataKey="pageviews"
            name="Page views"
            stroke="#01fefa"
            fill="url(#pv)"
            strokeWidth={2}
          />
          <Area
            type="monotone"
            dataKey="uniques"
            name="Unique visitors"
            stroke="#a78bfa"
            fill="url(#uq)"
            strokeWidth={2}
          />
        </AreaChart>
      </ResponsiveContainer>
    </div>
  );
}
