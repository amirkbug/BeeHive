import Chart from "../../../ui/molecules/Chart";

const tempTypes = ["bar", "dougnut", "area"];

const currentData = [
  { date: "2026-12-20", amount: 1250 },
  { date: "2026-12-21", amount: 1850 },
  { date: "2026-12-22", amount: 980 },
  { date: "2026-12-23", amount: 2400 },
  { date: "2026-12-24", amount: 1750 },
  { date: "2026-12-25", amount: 3100 },
  { date: "2026-12-26", amount: 2650 },
];

const previousData = [
  { date: "2026-12-13", amount: 1100 },
  { date: "2026-12-14", amount: 1600 },
  { date: "2026-12-15", amount: 1350 },
  { date: "2026-12-16", amount: 1950 },
  { date: "2026-12-17", amount: 1450 },
  { date: "2026-12-18", amount: 2200 },
  { date: "2026-12-19", amount: 1800 },
];

const baseClasses = {
  section: `
    overflow-x-auto
    flex flex-row
    items-center justify-between
    w-full h-fit
    gap-4
    px-4 py-4

    dark:bg-secondary-400
    bg-background-light
    `,
};

function ChartsPreview({ types = tempTypes, data }) {
  return (
    <article className={baseClasses.section}>
      {types.map((type) => (
        <Chart
          colors={data}
          currentData={currentData}
          previousData={previousData}
          key={type}
          token="md"
          chartType={type}
        />
      ))}
    </article>
  );
}

export default ChartsPreview;
