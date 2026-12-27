import NoData from "../../ui/organs/NoData";
import InnerLoading from "../../pages/InnerLoading";
import Chart from "../../ui/molecules/Chart";

import { useSelector } from "react-redux";
import { useGetChosenData } from "../data/utils/useGetChosenData";
import { DangerTriangleIcon } from "@solar-icons/react/linear";
import { useGetCustomizations } from "../settings/customazation/utils/useGetCustomizations";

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

function AllCharts({ period }) {
  const chosenId = useSelector((state) => state.data.chosenId);

  const {
    data: chosenIdData,
    isPending,
    error,
  } = useGetChosenData(chosenId, period);

  const {
    data: customizationData,
    isPending: chartsColorsIsPending,
    error: chartsColorsError,
  } = useGetCustomizations();

  if (!chosenId) {
    return (
      <NoData
        title="No Data Source Selected"
        description="Select a data source from data page to view your analytics and charts."
        Icon={null}
      />
    );
  }

  if (isPending || chartsColorsIsPending) {
    return <InnerLoading />;
  }

  if (error || chartsColorsError) {
    return (
      <NoData
        title="Unable to Load Charts"
        description="We couldn't retrieve chart data from this source. Check your connection settings or try again later."
        Icon={DangerTriangleIcon}
      />
    );
  }

  if (
    !chosenIdData?.data?.current?.length &&
    !chosenIdData?.data?.previous?.length
  ) {
    return (
      <NoData
        title="No Chart Data Available"
        description="There is no data available for this source and selected period."
        Icon={null}
      />
    );
  }

  const currentData = chosenIdData.data.current;
  const previousData = chosenIdData.data.previous;

  const chartColors = customizationData?.charts_colors ?? {};

  return (
    <section className={baseClasses.section}>
      <Chart
        currentData={currentData}
        previousData={previousData}
        colors={chartColors}
        period={period}
        token="sm"
        chartType="bar"
      />

      <Chart
        currentData={currentData}
        previousData={previousData}
        colors={chartColors}
        period={period}
        token="sm"
        chartType="dougnut"
      />

      <Chart
        currentData={currentData}
        previousData={previousData}
        colors={chartColors}
        period={period}
        token="sm"
        chartType="area"
      />

      <Chart
        currentData={currentData}
        previousData={previousData}
        colors={chartColors}
        period={period}
        token="sm"
        chartType="line"
      />
    </section>
  );
}

export default AllCharts;
