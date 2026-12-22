import ChartsRow from "../features/analytics/ChartsRow";

import {
  CalendarMarkIcon,
  CalendarIcon,
  CalendarMinimalisticIcon,
} from "@solar-icons/react/line-duotone";

const baseClasses = {
  section: `
  overflow-x-auto
  flex flex-col
  items-center justify-between
  w-full h-full
  pt-4
`,
};

function Analytics() {
  return (
    <section className={baseClasses.section}>
      <ChartsRow period="weekly" time="Past week" Icon={CalendarIcon} />
      <ChartsRow
        period="monthly"
        time="Past month"
        Icon={CalendarMinimalisticIcon}
      />
      <ChartsRow period="yearly" time="Past year" Icon={CalendarMarkIcon} />
    </section>
  );
}

export default Analytics;
