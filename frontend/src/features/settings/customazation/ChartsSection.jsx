import ChartsPreview from "./ChartsPreview";
import ColorInputs from "./ColorInputs";
import Explanations from "../../../ui/atoms/Explanations";

import { setChartColor } from "../settingsSlice";
import { usePatchCustomization } from "./utils/usePatchCustomization";

const firstChartTypes = ["bar", "pie", "area"];
const secondChartTypes = ["scatter", "dougnut", "line"];

const chartInputContents = [
  {
    title: "Primary",
    subTitle: "Main charts color.",
    token: "lg",
    colorState: "primary",
  },
  {
    title: "Secondary",
    subTitle: "Secondary charts color.",
    token: "lg",
    colorState: "secondary",
  },
  {
    title: "Accent",
    subTitle: "Highlight color.",
    token: "lg",
    colorState: "accent",
  },
];

const baseClasses = {
  div: `
    flex flex-col
    w-full
    gap-7
    `,
};

function ChartsSection({ data }) {
  const { mutate, isPending } = usePatchCustomization();
  function handleSave(colorKey, value) {
    mutate({
      charts_colors: {
        ...data,
        [colorKey]: value,
      },
    });
  }

  return (
    <section className={baseClasses.div}>
      <Explanations title="Customize Chart Colors">
        <p>
          Adjust the visual appearance of your charts by customizing three color
          roles. Primary defines the main data series, secondary represents
          additional data series, and accent is used for supporting elements
          such as labels, text, and backgrounds.
        </p>
      </Explanations>
      <ChartsPreview data={data} types={firstChartTypes} />
      <ChartsPreview data={data} types={secondChartTypes} />
      <ColorInputs
        onSave={handleSave}
        isPending={isPending}
        action={setChartColor}
        colorStateObj={data}
        contents={chartInputContents}
      />
    </section>
  );
}

export default ChartsSection;
