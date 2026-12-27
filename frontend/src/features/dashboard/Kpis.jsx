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
import { useGetKpis } from "./utils/useGetKpis";
import { useGetDataSources } from "../data/utils/useGetDataSources";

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
  const selectedPeriod = searchParams.get("period") || "weekly";

  const {
    data: kpiSettings,
    isPending: isKpisLoading,
    error: kpisError,
  } = useGetKpis();

  const {
    data: availableDataSources,
    isPending: isDataSourcesLoading,
    error: dataSourcesError,
  } = useGetDataSources();

  const {
    data: customizations,
    isPending: isCustomizationsLoading,
    error: customizationsError,
  } = useGetCustomizations();

  if (isCustomizationsLoading || isKpisLoading || isDataSourcesLoading) {
    return <InnerLoading />;
  }

  if (dataSourcesError) {
    return (
      <NoData message="Unable to load KPI data sources. Please try again." />
    );
  }

  if (kpisError) {
    return <NoData message="Unable to load KPI settings. Please try again." />;
  }

  if (customizationsError) {
    return (
      <NoData message="Unable to load KPI customizations. Please try again." />
    );
  }

  return (
    <section className={baseClasses.section}>
      {kpiSettings.map((kpi) => {
        const targetValue = kpi.targets[selectedPeriod];

        const dataSourceValue =
          availableDataSources.find(
            (dataSource) => dataSource.id === kpi.data_source,
          )?.current_amount || 0;

        const progressValue = chartValue(
          targetValue,
          dataSourceValue,
          kpi.trend_direction,
        );

        const kpiIcon = kpiIconName(kpi.icon);

        return (
          <Kpi
            key={kpi.id}
            colors={customizations.kpi_colors}
            chartValue={progressValue}
            token="md"
            kpiType={getKpiType(progressValue)}
            KpiIconName={kpiIcon}
            SubTxtIcon={null}
            title={kpi.title}
            number={formatKpiNumber(dataSourceValue, kpi.numberFormat)}
            subtxt={kpi.kpiCaption}
          />
        );
      })}
    </section>
  );
}

export default Kpis;
