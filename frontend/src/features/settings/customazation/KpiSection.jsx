import ColorInputs from "./ColorInputs";
import KpisPreview from "./KpisPreview";
import Explanations from "../../../ui/atoms/Explanations";

import { setFeedbackColor } from "../settingsSlice";
import { usePatchCustomization } from "./utils/usePatchCustomization";

const mainColors = [
  {
    title: "Success",
    subTitle: "Main color for success.",
    token: "lg",
    colorState: "successColor",
  },
  {
    title: "Warning",
    subTitle: "Main color for warnings.",
    token: "lg",
    colorState: "warningColor",
  },
  {
    title: "Destructure",
    subTitle: "Main color for errors.",
    token: "lg",
    colorState: "destructiveColor",
  },
];
const secondaryColors = [
  {
    title: "Secondary success",
    subTitle: "Secondary color for success.",
    token: "lg",
    colorState: "successColorSecondary",
  },
  {
    title: "Secondary warning",
    subTitle: "Secondary color for warnings.",
    token: "lg",
    colorState: "warningColorSecondary",
  },
  {
    title: "Secondary destructure",
    subTitle: "Secondary color for errors.",
    token: "lg",
    colorState: "destructiveColorSecondary",
  },
];

const baseClasses = {
  div: `
    flex flex-col
    w-full
    gap-7
    `,
};

function KpiSection({ data }) {
  const { mutate, isPending } = usePatchCustomization();
  function handleSave(colorKey, value) {
    mutate({
      kpi_colors: {
        ...data,
        [colorKey]: value,
      },
    });
  }

  return (
    <form className={baseClasses.div}>
      <Explanations title="Customize KPI Status Colors">
        <p>
          Personalize the colors used to represent different KPI statuses,
          including success, warning, and destructive states. Your selected
          colors will be applied consistently across KPI indicators throughout
          the dashboard.
        </p>
      </Explanations>
      <KpisPreview data={data} />
      <ColorInputs
        onSave={handleSave}
        isPending={isPending}
        action={setFeedbackColor}
        colorStateObj={data}
        contents={mainColors}
      />
      <ColorInputs
        onSave={handleSave}
        isPending={isPending}
        action={setFeedbackColor}
        colorStateObj={data}
        contents={secondaryColors}
      />
    </form>
  );
}

export default KpiSection;
