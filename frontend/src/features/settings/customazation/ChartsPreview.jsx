import Chart from "../../../ui/molecules/Chart";

const tempTypes = ["bar", "dougnut", "area"];

const baseClasses = {
  section: `
    overflow-x-auto
    flex flex-row
    items-center justify-between
    w-full h-fit
    gap-4
    px-4 py-4

    dark:bg-secondary-400
    bg-background-light
    `,
};

function ChartsPreview({ types = tempTypes }) {
  return (
    <article className={baseClasses.section}>
      {types.map((type) => (
        <Chart key={type} token="md" chartType={type} />
      ))}
    </article>
  );
}

export default ChartsPreview;
