import type { IconDefinition } from "@fortawesome/fontawesome-svg-core";

export type TimeRange = "Today" | "Week" | "Month" | "Quarter" | "Year" | "Custom";

export type InsightCategory =
  | "Practice Performance"
  | "Patient Outcomes"
  | "Follow-Up Performance"
  | "Condition Trends"
  | "Patient Engagement"
  | "Workload Analytics"
  | "Time Analytics"
  | "Risk Monitoring";

export type Metric = {
  id: string;
  label: string;
  value: string;
  change: string;
  insight: string;
  icon: IconDefinition;
};

export type TrendPoint = { label: string; value: number; compare?: number };

export type InsightData = {
  category: InsightCategory;
  summary: string;
  primaryAction: string;
  trendTitle: string;
  trend: TrendPoint[];
  comparison: Array<{ label: string; value: number; target: number }>;
  findings: Array<{ title: string; detail: string; tone: "green" | "amber" | "red" | "blue" }>;
  heatmap: number[][];
};

export type Recommendation = {
  id: string;
  category: InsightCategory | "All";
  title: string;
  detail: string;
  priority: "Low" | "Medium" | "High" | "Critical";
  action: string;
};