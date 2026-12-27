import Kpi from "../../ui/organs/Kpi";
import InnerLoading from "../../pages/InnerLoading";
import NoData from "../../ui/organs/NoData";

import { useSelector } from "react-redux";
import {
  chartValue,
  formatKpiNumber,
  getKpiType,
  kpiIconName,
  kpiNumberBaseOnDataSource,
} from "./utils/kpiHelpers";
import { useSearchParams } from "react-router-dom";
import { useGetCustomizations } from "../settings/customazation/utils/useGetCustomizations";

const baseClasses = {
  section: `
    overflow-x-auto
    flex flex-row shrink-0
    items-center justify-between
    w-full h-fit
    gap-5
    py-5
    pl-5
    pr-10
  `,
};

function Kpis() {
  const [searchParams] = useSearchParams();
  const targetPeriod = searchParams.get("period") || "weekly";

  const kpiContents = useSelector((state) => state.settings.kpiContents);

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
      {kpiContents.map((kpi) => {
        const target = kpi.targets[targetPeriod];
        const value = kpiNumberBaseOnDataSource(kpi.dataSource);
        const progress = chartValue(target, value, kpi.trendDirection);
        const kpiIcon = kpiIconName(kpi.icon);

        return (
          <Kpi
            colors={data.kpi_colors}
            key={kpi.id}
            chartValue={progress}
            token="md"
            kpiType={getKpiType(progress)}
            KpiIconName={kpiIcon}
            SubTxtIcon={null}
            title={kpi.title}
            number={formatKpiNumber(value, kpi.numberFormat)}
            subtxt={kpi.kpiCaption}
          />
        );
      })}
    </section>
  );
}

export default Kpis;
