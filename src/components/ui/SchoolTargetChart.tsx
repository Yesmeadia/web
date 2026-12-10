"use client";

import { useEffect, useState } from "react";
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
  LabelList,
} from "recharts";
import { motion } from "framer-motion";
import "./SchoolTargetChart.scss";

export interface SchoolData {
  year: string;
  A: number;
  B: number;
  C: number;
  D: number;
}

const DEFAULT_DATA: SchoolData[] = [
  { year: "2025", A: 0, B: 4, C: 16, D: 33 },
  { year: "2030", A: 1, B: 10, C: 20, D: 70 },
  { year: "2040", A: 10, B: 40, C: 200, D: 500 },
  { year: "2050", A: 25, B: 100, C: 400, D: 1000 },
];

const BAR_SERIES = [
  { key: "A", name: "Grade A", color: "#2A1B63" },
  { key: "B", name: "Grade B", color: "#A5874C" },
  { key: "C", name: "Grade C", color: "#1B635E" },
  { key: "D", name: "Grade D", color: "#7A284B" },
] as const;

interface SchoolTargetChartProps {
  data?: SchoolData[];
  title?: string;
  description?: string;
}

export default function SchoolTargetChart({
  data = DEFAULT_DATA,
  title = "Our Target",
  description = "Number of schools in different grades for coming years",
}: SchoolTargetChartProps) {
  const [chartData, setChartData] = useState<SchoolData[]>([]);
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    const handleResize = () => {
      setIsMobile(window.innerWidth < 768);
    };

    handleResize();
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  useEffect(() => {
    const timer = setTimeout(() => {
      setChartData(data);
    }, 100);

    return () => clearTimeout(timer);
  }, [data]);

  const chartConfig = {
    barSize: isMobile ? 12 : 22,
    fontSize: isMobile ? 10 : 12,
    margin: isMobile
      ? { top: 30, right: 10, left: -20, bottom: 0 }
      : { top: 40, right: 30, left: 0, bottom: 10 },
    height: isMobile ? 300 : 400,
  };

  return (
    <div className="school_target_container">
      <div className="text_content">
        <h2>{title}</h2>
        <p>{description}</p>
      </div>

      <motion.div
        className="chart_container"
        initial={{ opacity: 0, y: 50 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, ease: "easeOut" }}
      >
        <ResponsiveContainer width="100%" height={chartConfig.height}>
          <BarChart data={chartData} margin={chartConfig.margin}>
            <CartesianGrid strokeDasharray="3 3" className="custom-grid" />

            <XAxis
              dataKey="year"
              tick={{ fill: "#1F1D2B", fontSize: chartConfig.fontSize }}
            />
            <YAxis
              tick={{ fill: "#1F1D2B", fontSize: chartConfig.fontSize }}
              domain={[0, 1000]}
              tickCount={6}
              tickFormatter={(value) => (value === 0 ? "0" : `${value}`)}
            />

            <Tooltip
              cursor={{ fill: "rgba(42, 27, 99, 0.05)" }}
              contentStyle={{
                background: "#ffffff",
                borderRadius: "10px",
                border: "1px solid rgba(42, 27, 99, 0.15)",
                boxShadow: "0 8px 20px rgba(42, 27, 99, 0.1)",
                fontSize: "13px",
              }}
            />

            <Legend
              verticalAlign="bottom"
              align="center"
              iconType="circle"
              wrapperStyle={{
                paddingTop: isMobile ? 10 : 20,
                color: "#1F1D2B",
                fontSize: isMobile ? "11px" : "14px",
              }}
            />

            {BAR_SERIES.map((series) => (
              <Bar
                key={series.key}
                dataKey={series.key}
                name={series.name}
                fill={series.color}
                radius={[6, 6, 0, 0]}
                barSize={chartConfig.barSize}
                isAnimationActive={true}
                animationDuration={1500}
                animationEasing="ease-out"
              >
                <LabelList
                  dataKey={series.key}
                  position="top"
                  fill="#1F1D2B"
                  fontSize={chartConfig.fontSize}
                />
              </Bar>
            ))}
          </BarChart>
        </ResponsiveContainer>
      </motion.div>
    </div>
  );
}
