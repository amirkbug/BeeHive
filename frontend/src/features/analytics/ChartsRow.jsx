import ChartRowTitle from "./ChartRowTitle";
import AllCharts from "./AllCharts";

import { CalendarDateIcon } from "@solar-icons/react/line-duotone";

const baseClasses = {
  firstDiv: `
    flex flex-col
    items-center justify-start
    w-full
    pl-1
`,
};

function ChartsRow({ time = "Daily", Icon = CalendarDateIcon }) {
  return (
    <div className={baseClasses.firstDiv}>
      <ChartRowTitle Icon={Icon} time={time} />
      <AllCharts />
    </div>
  );
}

export default ChartsRow;
