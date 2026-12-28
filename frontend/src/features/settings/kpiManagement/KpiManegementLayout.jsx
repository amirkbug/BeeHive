import Form from "./Form";
import KpiPreview from "./KpiPreview";
import Explanations from "../../../ui/atoms/Explanations";
import Footer from "./Footer";
import InnerLoading from "../../../pages/InnerLoading";
import NoData from "../../../ui/organs/NoData";

import { useEffect } from "react";
import { useParams } from "react-router-dom";
import { useForm } from "react-hook-form";
import { useGetKpis } from "../../dashboard/utils/useGetKpis";
import { DangerTriangleIcon } from "@solar-icons/react/linear";
import { useGetSingleKpi } from "../../dashboard/utils/useGetSingleKpi";
import { usePatchKpi } from "../../dashboard/utils/usePatchKpi";

const baseClasses = {
  main: `
    flex flex-col
    w-full h-full
  `,
  content: `
    flex flex-col flex-1
    min-h-0
    overflow-y-auto
    gap-4
  `,
};

function KpiManegementLayout() {
  const { id } = useParams();

  const { data: selectedKpi, isPending, error } = useGetSingleKpi(id);

  const { mutate, isPending: mutateIsPending } = usePatchKpi();

  const {
    data: kpis,
    error: getSingleKpiIsError,
    isPending: getSingleKpiIsPending,
  } = useGetKpis();

  const { register, handleSubmit, control, reset, formState } = useForm({
    defaultValues: selectedKpi,
  });

  useEffect(() => {
    if (selectedKpi) {
      reset(selectedKpi);
    }
  }, [selectedKpi, reset]);

  function onSubmit(data) {
    mutate({
      id,
      value: data,
    });
  }

  if (isPending || getSingleKpiIsPending) {
    return <InnerLoading />;
  }

  if (error || getSingleKpiIsError) {
    return (
      <NoData
        Icon={DangerTriangleIcon}
        title="Unable to load KPI settings"
        description="We couldn't retrieve your KPI settings. Please try again later."
      />
    );
  }

  return (
    <form onSubmit={handleSubmit(onSubmit)} className={baseClasses.main}>
      <main className={baseClasses.content}>
        <Explanations title="Customize your KPI metrics.">
          <p>
            Choose which connected data sources and metrics your KPIs are based
            on, and configure the values you want to track on your dashboard.
          </p>
        </Explanations>

        <KpiPreview selectedKpi={selectedKpi} />

        <Form
          mutateIsPending={mutateIsPending}
          formState={formState}
          register={register}
          control={control}
          kpis={kpis}
          selectedKpi={selectedKpi}
        />
      </main>

      <Footer
        mutateIsPending={mutateIsPending}
        kpisIds={kpis.map((kpi) => kpi.id)}
        reset={reset}
      />
    </form>
  );
}

export default KpiManegementLayout;
