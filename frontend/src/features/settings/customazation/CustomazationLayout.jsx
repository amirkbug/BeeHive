import InnerLoading from "../../../pages/InnerLoading";
import Line from "../../../ui/atoms/Line";
import NoData from "../../../ui/organs/NoData";
import ChartsSection from "./ChartsSection";
import KpiSection from "./KpiSection";

import { SettingsMinimalisticIcon } from "@solar-icons/react/linear";
import { useGetCustomizations } from "./utils/useGetCustomizations";

const baseClasses = {
  section: `
    overflow-x-hidden
    flex flex-col
    items-center justify-start
    w-full h-full
    px-4
    gap-10
    `,

  line: `
      shrink-0
    `,

  div: `
    flex flex-row
    justify-between
    w-full
    `,
};

function CustomazationLayout() {
  const { data, isPending, error } = useGetCustomizations();

  if (isPending) {
    return <InnerLoading />;
  }

  if (error) {
    return (
      <NoData
        title="Unable to Load Customizations"
        description="We couldn't retrieve your customization settings. Please try again in a moment."
        Icon={SettingsMinimalisticIcon}
      />
    );
  }

  return (
    <section className={baseClasses.section}>
      <KpiSection data={data.kpi_colors} />
      <Line className={baseClasses.line} />
      <ChartsSection data={data.charts_colors} />
    </section>
  );
}

export default CustomazationLayout;
