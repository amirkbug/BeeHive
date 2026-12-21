import ChartTooltip from "../atoms/ChartTooltip";

import {
  Bar,
  BarChart,
  LabelList,
  XAxis,
  YAxis,
  CartesianGrid,
  PieChart,
  Pie,
  LineChart,
  Line,
  ScatterChart,
  Scatter,
  Area,
  AreaChart,
} from "recharts";

import { compactFormatter } from "../../utils/numberHelpers";
import { useSelector } from "react-redux";
import { memo, useMemo } from "react";

// Static data

const data = [
  { month: "Jan", revenue: 4200, profit: 1100 },
  { month: "Feb", revenue: 5800, profit: 1500 },
  { month: "Mar", revenue: 7200, profit: 2400 },
  { month: "Apr", revenue: 6100, profit: 1800 },
  { month: "May", revenue: 8900, profit: 3100 },
  { month: "Jun", revenue: 7400, profit: 2600 },
];

const pieData = [
  { month: "Jan", profit: 1100 },
  { month: "Feb", profit: 1500 },
  { month: "Mar", profit: 2400 },
  { month: "Apr", profit: 1800 },
  { month: "May", profit: 3100 },
  { month: "Jun", profit: 2600 },
];

const scatterData = [
  { month: "Jan", x: 1, revenue: 4200, profit: 1100 },
  { month: "Feb", x: 2, revenue: 5800, profit: 1500 },
  { month: "Mar", x: 3, revenue: 7200, profit: 2400 },
  { month: "Apr", x: 4, revenue: 6100, profit: 1800 },
  { month: "May", x: 5, revenue: 8900, profit: 3100 },
  { month: "Jun", x: 6, revenue: 7400, profit: 2600 },
];

const DEFAULT_DOT = {
  r: 3,
};

const ACTIVE_DOT = {
  r: 6,
};

const BAR_RADIUS_REVENUE = [4, 4, 0, 0];

const BAR_RADIUS_PROFIT = [2, 2, 0, 0];

const BAR_Y_AXIS_LABEL = {
  position: "insideTopLeft",
  angle: -90,
  dy: 60,
};

const SCATTER_DOMAIN = [1, 6];

const SCATTER_TICKS = [1, 2, 3, 4, 5, 6];

// Static formatters

const formatCompact = (value) => compactFormatter(value);

const formatCompactNumber = (value) => compactFormatter(Number(value));

const formatScatterMonth = (value) => scatterData[value - 1]?.month ?? "";

// Chart configuration

const tokens = {
  sm: {
    containerPadding: "p-8",
    barAndLineAndScatterChartSize: {
      width: 731,
      height: 206,
    },
    pieAndDonutChartSize: {
      width: 196,
      height: 176,
    },
    donutChartRadius: 42,
  },

  md: {
    containerPadding: "px-6 py-8",
    barAndLineAndScatterChartSize: {
      width: 715,
      height: 256,
    },
    pieAndDonutChartSize: {
      width: 285,
      height: 246.5,
    },
    donutChartRadius: 59,
  },

  lg: {
    containerPadding: "p-12",
    barAndLineAndScatterChartSize: {
      width: 683,
      height: 324,
    },
    pieAndDonutChartSize: {
      width: 345,
      height: 319,
    },
    donutChartRadius: 78,
  },
};

const types = {
  primary: {
    tooltip: {
      labelBackground: "var(--color-primary-100)",
      txtColor: "var(--color-secondary-500)",
    },

    txtColor: {
      firstBarAndGrid: "var(--color-primary-100)",
      secondBar: "var(--color-primary-100-alpha-60)",
    },
  },

  secondary: {
    tooltip: {
      labelBackground: "var(--color-secondary-500)",
      txtColor: "var(--color-primary-100)",
    },

    txtColor: {
      firstBarAndGrid: "var(--color-secondary-500)",
      secondBar: "var(--color-secondary-500-alpha-60)",
    },
  },
};

const chartTypes = ["bar", "line", "pie", "dougnut", "scatter", "area"];

const paddingBaseOnChartType = {
  sm: "pr-8 pb-2 pt-6",
  md: "pr-8 pt-8 pb-5",
  lg: "pr-10 pb-8 pt-12",
};

const baseClasses = {
  article: `
    items-center justify-center
    max-w-3xl
    rounded-lg
    shrink-0
    transition-all
    text-primary-100-alpha-60 
    bg-primary-100
    dark:text-primary-100-alpha-60 
    dark:bg-secondary-500
  `,
};

const Chart = memo(function Chart({
  chartType = "pie",
  token = "lg",
  type = "secondary",
  className = "",
}) {
  const selectedPaddingBaseOnChartType =
    paddingBaseOnChartType[token] ?? paddingBaseOnChartType.sm;

  const selectedType = types[type] ?? types.primary;

  const selectedToken = tokens[token] ?? tokens.md;

  const selectedChartType = chartTypes.includes(chartType) ? chartType : "bar";
  //Real data from server

  // Redux colors
  const primary = useSelector((state) => state.settings.chartColors.primary);

  const secondary = useSelector(
    (state) => state.settings.chartColors.secondary,
  );

  const accent = useSelector((state) => state.settings.chartColors.accent);

  // Memoized dynamic styles
  const chartStyle = useMemo(
    () => ({
      ...selectedToken.barAndLineAndScatterChartSize,
      maxWidth: "100%",
    }),
    [selectedToken],
  );

  const pieChartStyle = selectedToken.pieAndDonutChartSize;

  const activeShape = useMemo(
    () => ({
      fill: secondary,
    }),
    [secondary],
  );

  const articleStyle = useMemo(
    () => ({
      "--accent-color": accent,
    }),
    [accent],
  );

  // Chart container

  return (
    <article
      style={articleStyle}
      className={`
        hover:shadow-[0_0_20px_var(--accent-color)]
        ${baseClasses.article}
        ${
        selectedChartType === "pie" || selectedChartType === "dougnut"
        ? "h-full"
        : `${selectedPaddingBaseOnChartType} pl-0`
        }
        ${selectedToken.containerPadding}
        ${className}
      `}
    >
      {/* Scatter Chart */}

      {selectedChartType === "scatter" && (
        <ScatterChart responsive style={chartStyle}>
          <CartesianGrid
            stroke={"var(--color-primary-300)"}
            strokeOpacity={0.25}
            strokeDasharray="4 4"
          />

          <XAxis
            type="number"
            dataKey="x"
            domain={SCATTER_DOMAIN}
            ticks={SCATTER_TICKS}
            tickFormatter={formatScatterMonth}
            tick={"var(--color-primary-300)"}
          />

          <YAxis
            type="number"
            tick={"var(--color-primary-300)"}
            axisLine={false}
            tickFormatter={formatCompact}
          />

          <ChartTooltip
            labelColor={selectedType.tooltip.txtColor}
            backgroundColor={selectedType.tooltip.labelBackground}
          />

          <Scatter
            name="Revenue"
            data={scatterData}
            dataKey="revenue"
            fill={primary}
          />

          <Scatter
            name="Profit"
            data={scatterData}
            dataKey="profit"
            fill={secondary}
          />
        </ScatterChart>
      )}

      {/* Area Chart */}

      {selectedChartType === "area" && (
        <AreaChart responsive data={data} style={chartStyle}>
          <CartesianGrid
            stroke={"var(--color-primary-300)"}
            strokeOpacity={0.25}
            strokeDasharray="4 4"
          />

          <XAxis dataKey="month" tick={"var(--color-primary-300)"} />

          <YAxis
            tick={"var(--color-primary-300)"}
            axisLine={false}
            tickFormatter={formatCompact}
          />

          <ChartTooltip
            labelColor={selectedType.tooltip.txtColor}
            backgroundColor={selectedType.tooltip.labelBackground}
          />

          <Area
            type="monotone"
            dataKey="revenue"
            name="Revenue"
            stroke={primary}
            fill={primary}
            strokeWidth={2.5}
          />

          <Area
            type="monotone"
            dataKey="profit"
            name="Profit"
            stroke={secondary}
            fill={secondary}
            strokeWidth={2.5}
          />
        </AreaChart>
      )}

      {/* Line Chart */}

      {selectedChartType === "line" && (
        <LineChart responsive data={data} style={chartStyle}>
          <CartesianGrid
            stroke={"var(--color-primary-300)"}
            strokeOpacity={0.25}
            strokeDasharray="4 4"
          />

          <XAxis dataKey="month" tick={"var(--color-primary-300)"} />

          <YAxis
            tick={"var(--color-primary-300)"}
            axisLine={false}
            tickFormatter={formatCompact}
          />

          <ChartTooltip
            labelColor={selectedType.tooltip.txtColor}
            backgroundColor={selectedType.tooltip.labelBackground}
          />

          <Line
            type="linear"
            dataKey="revenue"
            name="Revenue"
            stroke={primary}
            strokeWidth={2.5}
            dot={DEFAULT_DOT}
            activeDot={ACTIVE_DOT}
          />

          <Line
            type="linear"
            dataKey="profit"
            name="Profit"
            stroke={secondary}
            strokeWidth={2.5}
            dot={DEFAULT_DOT}
            activeDot={ACTIVE_DOT}
          />
        </LineChart>
      )}

      {/* Donut Chart */}

      {selectedChartType === "dougnut" && (
        <PieChart responsive style={pieChartStyle}>
          <Pie
            activeShape={activeShape}
            paddingAngle={5}
            innerRadius={selectedToken.donutChartRadius}
            data={pieData}
            dataKey="profit"
            nameKey="month"
            fill={primary}
          />

          <ChartTooltip
            labelColor={selectedType.tooltip.txtColor}
            backgroundColor={selectedType.tooltip.labelBackground}
          />
        </PieChart>
      )}

      {/* Pie Chart */}

      {selectedChartType === "pie" && (
        <PieChart responsive style={pieChartStyle}>
          <Pie
            activeShape={activeShape}
            paddingAngle={0.5}
            cornerRadius={3}
            data={pieData}
            dataKey="profit"
            nameKey="month"
            fill={primary}
          />

          <ChartTooltip
            labelColor={selectedType.tooltip.txtColor}
            backgroundColor={selectedType.tooltip.labelBackground}
          />
        </PieChart>
      )}

      {/* Bar Chart */}

      {selectedChartType === "bar" && (
        <BarChart
          style={selectedToken.barAndLineAndScatterChartSize}
          responsive
          data={data}
        >
          <CartesianGrid
            stroke={"var(--color-primary-300)"}
            strokeOpacity={0.25}
            strokeDasharray="4 4"
          />

          <ChartTooltip
            labelColor={selectedType.tooltip.txtColor}
            backgroundColor={selectedType.tooltip.labelBackground}
          />

          <XAxis tick={"var(--color-primary-300)"} dataKey="month" />

          <YAxis
            tick={"var(--color-primary-300)"}
            tickFormatter={formatCompact}
            label={BAR_Y_AXIS_LABEL}
          />

          <Bar radius={BAR_RADIUS_REVENUE} fill={primary} dataKey="revenue">
            <LabelList
              fill={primary}
              dataKey="revenue"
              position="top"
              formatter={formatCompactNumber}
              fontSize={11}
            />
          </Bar>

          <Bar radius={BAR_RADIUS_PROFIT} fill={secondary} dataKey="profit">
            <LabelList
              dataKey="profit"
              position="top"
              formatter={formatCompactNumber}
              fontSize={11}
              fill={secondary}
            />
          </Bar>
        </BarChart>
      )}
    </article>
  );
});

export default Chart;
