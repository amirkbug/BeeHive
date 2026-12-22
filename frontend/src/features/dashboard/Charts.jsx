import Chart from "../../ui/molecules/Chart";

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
  return (
    <section className={baseClasses.section}>
      <Chart
        period={period}
        previousData={previousData}
        currentData={currentData}
        chartType={chartTypes.at(0)}
        token={token}
      />
      <Chart
        previousData={previousData}
        currentData={currentData}
        chartType={chartTypes.at(1)}
        token={token}
      />
      <Chart
        previousData={previousData}
        currentData={currentData}
        chartType={chartTypes.at(2)}
        token={token}
      />
    </section>
  );
}

export default Charts;
