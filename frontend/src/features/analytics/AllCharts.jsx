import NoData from "../../ui/organs/NoData";
import InnerLoading from "../../pages/InnerLoading";
import Chart from "../../ui/molecules/Chart";

import { useSelector } from "react-redux";
import { useGetChosenData } from "../data/utils/useGetChosenData";
import { DangerTriangleIcon } from "@solar-icons/react/linear";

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

  if (!chosenId) {
    return (
      <NoData
        title="No Data Source Selected"
        description="Select a data source from data page to view your analytics and charts."
        Icon={null}
      />
    );
  }

  if (error) {
    return (
      <NoData
        title="Unable to Load Data"
        description="We couldn't retrieve data from this source. Please try again later."
        Icon={DangerTriangleIcon}
      />
    );
  }

  if (chosenIdData?.data?.status === "error") {
    return (
      <NoData
        title="Data Source Connection Failed"
        description="We couldn't fetch data from this source. Check your connection settings or try syncing it again."
        Icon={DangerTriangleIcon}
      />
    );
  }

  if (isPending) {
    return <InnerLoading />;
  }

  const currentData = chosenIdData.data.current;
  const previousData = chosenIdData.data.previous;

  return (
    <section className={baseClasses.section}>
      <Chart
        currentData={currentData}
        previousData={previousData}
        period={period}
        token="sm"
        chartType="bar"
      />
      <Chart
        currentData={currentData}
        previousData={previousData}
        period={period}
        token="sm"
        chartType="dougnut"
      />
      <Chart
        currentData={currentData}
        previousData={previousData}
        period={period}
        token="sm"
        chartType="area"
      />
      <Chart
        currentData={currentData}
        previousData={previousData}
        period={period}
        token="sm"
        chartType="line"
      />
    </section>
  );
}

export default AllCharts;
