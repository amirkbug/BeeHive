import CustomContent from "../atoms/ChartTooltip";

import {
  Bar,
  BarChart,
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
  Tooltip,
} from "recharts";
import { compactFormatter } from "../../utils/numberHelpers";
import { useSelector } from "react-redux";
import { memo, useMemo } from "react";

const DEFAULT_DOT = {
  r: 3,
};

const ACTIVE_DOT = {
  r: 6,
};

const BAR_RADIUS_REVENUE = [4, 4, 0, 0];

const BAR_RADIUS_PROFIT = [2, 2, 0, 0];

// Static formatters

const formatCompact = (value) => compactFormatter(value);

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
  currentData,
  previousData,
  period = "weekly",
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

  const getXValue = (date, period) => {
    switch (period) {
      case "weekly":
        // Saturday = 0 ... Friday = 6
        return (date.getDay() + 1) % 7;

      case "monthly":
        // 1 ... 31
        return date.getDate();

      case "yearly":
        // January = 0 ... December = 11
        return date.getMonth();

      default:
        return 0;
    }
  };

  // we need an timestamp in data for future calculations
  const normalizeData = (data) =>
    data.map((item) => {
      const date = new Date(item.date);

      return {
        ...item,
        timestamp: date.getTime(),
        xValue: getXValue(date, period),
      };
    });

  const normalizedCurrentData = normalizeData(currentData);
  const normalizedPreviousData = normalizeData(previousData);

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

  // Format date values based on the selected period.
  const formatDateValue = (value) => {
    switch (period) {
      case "weekly":
        return ["Sat", "Sun", "Mon", "Tue", "Wed", "Thu", "Fri"][value] ?? "";

      case "monthly":
        return String(value);

      case "yearly":
        return (
          [
            "Jan",
            "Feb",
            "Mar",
            "Apr",
            "May",
            "Jun",
            "Jul",
            "Aug",
            "Sep",
            "Oct",
            "Nov",
            "Dec",
          ][value] ?? ""
        );

      default:
        return "";
    }
  };

  const xAxisTicks = {
    weekly: [0, 1, 2, 3, 4, 5, 6],
    monthly: Array.from({ length: 31 }, (_, index) => index + 1),
    yearly: Array.from({ length: 12 }, (_, index) => index),
  };

  const aggregateData = (data) => {
    const totals = new Map();

    data.forEach((item) => {
      const currentAmount = totals.get(item.xValue) ?? 0;

      totals.set(item.xValue, currentAmount + Number(item.amount || 0));
    });

    return totals;
  };

  const currentTotals = aggregateData(normalizedCurrentData);
  const previousTotals = aggregateData(normalizedPreviousData);

  const comparisonData = xAxisTicks[period].map((xValue) => ({
    xValue,
    current: currentTotals.get(xValue) ?? 0,
    previous: previousTotals.get(xValue) ?? 0,
  }));

  const pieComparisonData = [
    {
      name: "Current",
      amount: normalizedCurrentData.reduce(
        (total, item) => total + Number(item.amount || 0),
        0,
      ),
    },
    {
      name: "Previous",
      amount: normalizedPreviousData.reduce(
        (total, item) => total + Number(item.amount || 0),
        0,
      ),
    },
  ];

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
            stroke="var(--color-primary-300)"
            strokeOpacity={0.25}
            strokeDasharray="4 4"
          />

          <XAxis
            type="number"
            dataKey="xValue"
            domain={
              period === "weekly"
                ? [0, 6]
                : period === "monthly"
                  ? [1, 31]
                  : [0, 11]
            }
            ticks={xAxisTicks[period]}
            tickFormatter={formatDateValue}
            tick="var(--color-primary-300)"
          />

          <YAxis
            type="number"
            dataKey="amount"
            tick="var(--color-primary-300)"
            axisLine={false}
            tickFormatter={formatCompact}
          />

          <Tooltip
            content={
              <CustomContent
                backgroundColor={selectedType.tooltip.labelBackground}
              />
            }
            isAnimationActive={false}
          />

          <Scatter
            name="Current"
            data={normalizedCurrentData}
            dataKey="amount"
            fill={primary}
          />

          <Scatter
            name="Previous"
            data={normalizedPreviousData}
            dataKey="amount"
            fill={secondary}
          />
        </ScatterChart>
      )}

      {/* Area Chart */}

      {selectedChartType === "area" && (
        <AreaChart responsive data={comparisonData} style={chartStyle}>
          <CartesianGrid
            stroke="var(--color-primary-300)"
            strokeOpacity={0.25}
            strokeDasharray="4 4"
          />

          <XAxis
            type="number"
            dataKey="xValue"
            domain={
              period === "weekly"
                ? [0, 6]
                : period === "monthly"
                  ? [1, 31]
                  : [0, 11]
            }
            ticks={xAxisTicks[period]}
            interval={0}
            tickFormatter={formatDateValue}
            tick="var(--color-primary-300)"
          />

          <YAxis
            tick="var(--color-primary-300)"
            axisLine={false}
            tickFormatter={formatCompact}
          />

          <Tooltip
            content={
              <CustomContent
                backgroundColor={selectedType.tooltip.labelBackground}
              />
            }
            isAnimationActive={false}
          />
          <Area
            type="monotone"
            dataKey="current"
            name="Current"
            stroke={primary}
            fill={primary}
            fillOpacity={0.2}
            strokeWidth={2.5}
          />

          <Area
            type="monotone"
            dataKey="previous"
            name="Previous"
            stroke={secondary}
            fill={secondary}
            fillOpacity={0.2}
            strokeWidth={2.5}
          />
        </AreaChart>
      )}

      {/* Line Chart */}

      {selectedChartType === "line" && (
        <LineChart responsive data={comparisonData} style={chartStyle}>
          <CartesianGrid
            stroke="var(--color-primary-300)"
            strokeOpacity={0.25}
            strokeDasharray="4 4"
          />

          <XAxis
            type="number"
            dataKey="xValue"
            domain={
              period === "weekly"
                ? [0, 6]
                : period === "monthly"
                  ? [1, 31]
                  : [0, 11]
            }
            ticks={xAxisTicks[period]}
            interval={0}
            tickFormatter={formatDateValue}
            tick="var(--color-primary-300)"
          />

          <YAxis
            tick="var(--color-primary-300)"
            axisLine={false}
            tickFormatter={formatCompact}
          />

          <Tooltip
            content={
              <CustomContent
                backgroundColor={selectedType.tooltip.labelBackground}
              />
            }
            isAnimationActive={false}
          />

          <Line
            type="monotone"
            dataKey="current"
            name="Current"
            stroke={primary}
            strokeWidth={2.5}
            dot={DEFAULT_DOT}
            activeDot={ACTIVE_DOT}
          />

          <Line
            type="monotone"
            dataKey="previous"
            name="Previous"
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
            data={pieComparisonData}
            dataKey="amount"
            nameKey="name"
            innerRadius={selectedToken.donutChartRadius}
            paddingAngle={5}
            fill={primary}
          />

          <Tooltip
            content={
              <CustomContent
                backgroundColor={selectedType.tooltip.labelBackground}
              />
            }
            isAnimationActive={false}
          />
        </PieChart>
      )}

      {/* Pie Chart */}

      {selectedChartType === "pie" && (
        <PieChart responsive style={pieChartStyle}>
          <Pie
            data={pieComparisonData}
            dataKey="amount"
            nameKey="name"
            paddingAngle={0.5}
            cornerRadius={3}
            fill={primary}
          />

          <Tooltip
            content={
              <CustomContent
                backgroundColor={selectedType.tooltip.labelBackground}
              />
            }
            isAnimationActive={false}
          />
        </PieChart>
      )}

      {/* Bar Chart */}

      {selectedChartType === "bar" && (
        <BarChart responsive data={comparisonData} style={chartStyle}>
          <CartesianGrid
            stroke="var(--color-primary-300)"
            strokeOpacity={0.25}
            strokeDasharray="4 4"
          />

          <XAxis
            dataKey="xValue"
            ticks={xAxisTicks[period]}
            interval={0}
            tickFormatter={formatDateValue}
            tick="var(--color-primary-300)"
          />

          <YAxis
            tick="var(--color-primary-300)"
            axisLine={false}
            tickFormatter={formatCompact}
          />

          <Tooltip
            content={
              <CustomContent
                backgroundColor={selectedType.tooltip.labelBackground}
              />
            }
            isAnimationActive={false}
          />

          <Bar
            dataKey="current"
            name="Current"
            fill={primary}
            radius={BAR_RADIUS_REVENUE}
          />

          <Bar
            dataKey="previous"
            name="Previous"
            fill={secondary}
            radius={BAR_RADIUS_PROFIT}
          />
        </BarChart>
      )}
    </article>
  );
});

export default Chart;
