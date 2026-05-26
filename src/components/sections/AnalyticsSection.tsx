"use client";

import { motion } from "framer-motion";
import {
  BarChart3,
  TrendingUp,
  PieChart,
  Activity,
  Database,
  FileSpreadsheet,
} from "lucide-react";
import SectionHeader from "@/components/ui/SectionHeader";
import Card from "@/components/ui/Card";
import Chip from "@/components/ui/Chip";

const analyticsCapabilities = [
  {
    icon: BarChart3,
    title: "Business Intelligence Dashboards",
    description:
      "Custom analytical dashboards for data-driven decision making. Transform raw datasets into structured visual insights with interactive filtering.",
    tools: ["Python", "Pandas", "SQL", "Excel"],
    metric: { value: "10+", label: "Dashboards Built" },
  },
  {
    icon: TrendingUp,
    title: "Forecasting & Trend Analysis",
    description:
      "Statistical forecasting models for time-series data. Identify patterns, seasonality, and anomalies in complex datasets.",
    tools: ["Python", "Statistical Modeling", "NumPy", "Matplotlib"],
    metric: { value: "95%", label: "Prediction Accuracy" },
  },
  {
    icon: PieChart,
    title: "Data Visualization Pipelines",
    description:
      "End-to-end visualization workflows from data ingestion to interactive charts. Automated report generation with narrative insights.",
    tools: ["D3.js", "Matplotlib", "Plotly", "React"],
    metric: { value: "50k+", label: "Data Points Processed" },
  },
  {
    icon: Activity,
    title: "Real-time Analytics",
    description:
      "Streaming analytics systems for monitoring operational metrics. Real-time alerting and anomaly detection for critical business KPIs.",
    tools: ["WebSocket", "Redis", "PostgreSQL", "React"],
    metric: { value: "<100ms", label: "Processing Latency" },
  },
  {
    icon: Database,
    title: "ETL & Data Engineering",
    description:
      "Data cleaning, transformation, and loading pipelines. Structured data processing from multiple sources with validation and quality checks.",
    tools: ["Python", "SQL", "Pandas", "Airflow"],
    metric: { value: "99.9%", label: "Data Quality" },
  },
  {
    icon: FileSpreadsheet,
    title: "Financial Analytics",
    description:
      "Quantitative analysis tools for financial data. Portfolio analytics, risk metrics, and performance attribution systems.",
    tools: ["Python", "NumPy", "Pandas", "SQL"],
    metric: { value: "5+", label: "Financial Models" },
  },
];

export default function AnalyticsSection() {
  return (
    <section id="analytics" className="py-24">
      <SectionHeader
        label="analytics"
        title="Data Systems"
        description="Analytics infrastructure, dashboards, and data-driven decision systems."
      />

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {analyticsCapabilities.map((cap, i) => (
          <motion.div
            key={cap.title}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-50px" }}
            transition={{ duration: 0.4, delay: i * 0.08 }}
            className="border border-outline bg-surface p-6 hover:border-primary/40 transition-colors duration-200 group"
          >
            {/* Header */}
            <div className="flex items-center justify-between mb-4">
              <cap.icon
                size={22}
                className="text-primary opacity-80 group-hover:opacity-100 transition-opacity"
              />
              <div className="text-right">
                <p className="font-mono text-lg font-bold text-primary">
                  {cap.metric.value}
                </p>
                <p className="font-mono text-xs text-text-dim">
                  {cap.metric.label}
                </p>
              </div>
            </div>

            {/* Content */}
            <h3 className="font-mono text-base font-bold text-text mb-2">
              {cap.title}
            </h3>
            <p className="font-sans text-sm text-text-muted leading-relaxed mb-4">
              {cap.description}
            </p>

            {/* Tools */}
            <div className="flex flex-wrap gap-1.5">
              {cap.tools.map((tool) => (
                <Chip key={tool} label={tool} variant="muted" />
              ))}
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
