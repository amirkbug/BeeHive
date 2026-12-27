import InnerLoading from "../../pages/InnerLoading";
import Chart from "../../ui/molecules/Chart";
import NoData from "../../ui/organs/NoData";
import { useGetCustomizations } from "../settings/customazation/utils/useGetCustomizations";

const baseClasses = {
  section: `
  overflow-x-auto
  flex flex-row
  justify-between
  w-full
  gap-4
  py-5.75
  pl-5
  pr-10
  shrink-0
`,
};

function Charts({
  chartTypes = ["scatter", "dougnut", "bar"],
  token = "lg",
  previousData,
  currentData,
  period,
}) {
  const { data, isPending, error } = useGetCustomizations();

  if (isPending) {
    return <InnerLoading />;
  }

  if (error || !data) {
    return (
      <NoData message="Unable to load KPI customizations. Please try again." />
    );
  }
  return (
    <section className={baseClasses.section}>
      <Chart
        colors={data.charts_colors}
        period={period}
        previousData={previousData}
        currentData={currentData}
        chartType={chartTypes.at(0)}
        token={token}
      />
      <Chart
        colors={data.charts_colors}
        previousData={previousData}
        currentData={currentData}
        chartType={chartTypes.at(1)}
        token={token}
      />
      <Chart
        colors={data.charts_colors}
        previousData={previousData}
        currentData={currentData}
        chartType={chartTypes.at(2)}
        token={token}
      />
    </section>
  );
}

export default Charts;
