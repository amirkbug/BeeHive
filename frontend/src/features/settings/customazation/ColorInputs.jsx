import ColorInput from "../../../ui/organs/ColorInput";

const baseClasses = {
  div: `
    flex flex-row
    items-start justify-start
    w-full
    gap-4
  `,
};

function ColorInputs({ contents, colorStateObj, onSave, isPending }) {
  return (
    <div className={baseClasses.div}>
      {contents.map((content) => (
        <ColorInput
          key={content.title}
          isPending={isPending}
          onSave={(value) => onSave(content.colorState, value)}
          title={content.title}
          subTitle={content.subTitle}
          token={content.token}
          defaultColor={colorStateObj[content.colorState]}
        />
      ))}
    </div>
  );
}

export default ColorInputs;
