import Kpi from "../../../ui/organs/Kpi";

import {
  DangerTriangleIcon,
  GraphUpIcon,
  WalletMoneyIcon,
} from "@solar-icons/react/line-duotone";

const baseClasses = {
  secondSection: `
    overflow-x-scroll
    flex flex-row
    items-center justify-between
    w-full
    gap-2.5
    px-4 py-4

    dark:bg-secondary-400
    bg-background-light
    `,
};

function KpiPreview({ data }) {
  return (
    <article
      className={`
        ${baseClasses.secondSection}
      `}
    >
      <Kpi
        colors={data}
        chartValue={85}
        token="md"
        kpiType="success"
        KpiIconName={GraphUpIcon}
        SubTxtIcon={null}
        title="Revenue Growth"
        number="+18.6%"
        subtxt="Revenue increased this month."
      />

      <Kpi
        colors={data}
        chartValue={30}
        token="md"
        kpiType="warning"
        KpiIconName={WalletMoneyIcon}
        SubTxtIcon={null}
        title="Revenue at Risk"
        number="$9,923"
        subtxt="Potential revenue at risk."
      />

      <Kpi
        colors={data}
        chartValue={15}
        token="md"
        kpiType="destructive"
        KpiIconName={DangerTriangleIcon}
        SubTxtIcon={null}
        title="Critical Issues"
        number="24"
        subtxt="Issues require immediate attention."
      />
    </article>
  );
}

export default KpiPreview;
