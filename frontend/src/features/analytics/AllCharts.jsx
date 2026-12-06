import Chart from "../../ui/molecules/Chart";

const baseClasses = {
  section: `
    overflow-x-auto
    flex flex-row
    items-center justify-start
    w-full
    gap-4
    py-3
    pl-4
    pr-10
    `,
};

function AllCharts() {
  return (
    <section className={baseClasses.section}>
      <Chart token="sm" chartType="bar" />
      <Chart token="sm" chartType="dougnut" />
      <Chart token="sm" chartType="area" />
      <Chart token="sm" chartType="line" />
    </section>
  );
}

export default AllCharts;
