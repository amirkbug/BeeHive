import Kpi from "../../../ui/organs/Kpi";
import InnerLoading from "../../../pages/InnerLoading";
import NoData from "../../../ui/organs/NoData";

import {
  chartValue,
  formatKpiNumber,
  getKpiType,
  kpiIconName,
} from "../../dashboard/utils/kpiHelpers";
import { DangerTriangleIcon } from "@solar-icons/react/linear";
import { useGetCustomizations } from "../customazation/utils/useGetCustomizations";

// Base classes
const baseClasses = {
  article: `
    flex flex-col
    items-center justify-center
    w-full
    gap-2.5
    py-4
    bg-secondary-400
  `,
};

const TARGET_DUMB_VALUE = 10000;

// Component itself
function KpiPreview({ selectedKpi }) {
  const { data, isPending, error } = useGetCustomizations();

  if (isPending) {
    return (
      <article className={baseClasses.article}>
        <InnerLoading />
      </article>
    );
  }

  if (error) {
    return (
      <article className={baseClasses.article}>
        <NoData
          Icon={DangerTriangleIcon}
          title="Unable to load KPI preview styles"
          description="We couldn't retrieve your kpi customization settings."
        />
      </article>
    );
  }

  const target = selectedKpi.targets.weekly;
  const value = TARGET_DUMB_VALUE;
  const progress = chartValue(target, value, selectedKpi.trend_direction);
  const kpiIcon = kpiIconName(selectedKpi.icon);

  return (
    <article className={baseClasses.article}>
      <Kpi
        colors={data.kpi_colors}
        key={selectedKpi.id}
        chartValue={progress}
        token="md"
        kpiType={getKpiType(progress)}
        KpiIconName={kpiIcon}
        SubTxtIcon={null}
        title={selectedKpi.title}
        number={formatKpiNumber(value, selectedKpi.number_format)}
        subtxt={selectedKpi.kpi_caption}
      />
    </article>
  );
}

export default KpiPreview;
