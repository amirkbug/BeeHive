import OnlyColorInput from "../molecules/OnlyColorInput";
import InputContainer from "../molecules/InputContainer";
import { useState } from "react";

const baseClasses = {
  div: `
    flex flex-row
    items-center justify-center
    w-full
    gap-2
  `,
};

function ColorInput({
  title,
  subTitle,
  token = "sm",
  defaultColor,
  onSave,
  isPending,
}) {
  const [previewColor, setPreviewColor] = useState(defaultColor);

  return (
    <div className={baseClasses.div}>
      <OnlyColorInput
        onSave={onSave}
        isPending={isPending}
        previewColor={previewColor}
        setPreviewColor={setPreviewColor}
        token={token}
      />

      <InputContainer token={token} isTypeInverse>
        <InputContainer.InputTxt>{title}</InputContainer.InputTxt>

        <InputContainer.Input
          disabled={isPending}
          onBlur={(e) => onSave(e.target.value)}
          onChange={(e) => setPreviewColor(e.target.value)}
          value={previewColor}
          LeftIcon={null}
          placeholderText="#E7D7B5AA"
        />

        <InputContainer.InputTxt isCaption>{subTitle}</InputContainer.InputTxt>
      </InputContainer>
    </div>
  );
}
export default ColorInput;
