import InnerLoading from "../../pages/InnerLoading";
import NoData from "../../ui/organs/NoData";
import Charts from "./Charts";

import { useSelector } from "react-redux";
import { useSearchParams } from "react-router-dom";
import { useGetChosenData } from "../data/utils/useGetChosenData";
import {
  DatabaseIcon,
  DangerTriangleIcon,
} from "@solar-icons/react/line-duotone";

const baseClasses = {
  div: `
    overflow-x-hidden
    w-full h-full
    mt-4.25
  `,

  section: `
    flex flex-col flex-1
    justify-between
    w-full h-full
  `,
};

function ChartsContainer() {
  const chosenId = useSelector((state) => state.data.chosenId);
  const [searchParams] = useSearchParams();
  const period = searchParams.get("period") || "weekly";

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
        Icon={DatabaseIcon}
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
    <div className={baseClasses.div}>
      <section className={baseClasses.section}>
        <Charts
          period={period}
          previousData={previousData}
          currentData={currentData}
          token="lg"
          chartTypes={["scatter", "dougnut", "bar"]}
        />
        <Charts
          previousData={previousData}
          currentData={currentData}
          chosenIdData={chosenIdData}
          token="lg"
          chartTypes={["pie", "line", "area"]}
        />
      </section>
    </div>
  );
}

export default ChartsContainer;
