import OnlyColorInput from "../molecules/OnlyColorInput";
import InputContainer from "../molecules/InputContainer";

const baseClasses = {
  div: `
    flex flex-row
    items-center justify-center
    w-full
    gap-2
  `,
};

function ColorInput({
  title = "Background color",
  subTitle = "Profile background color.",
  token = "sm",
  backgroundColor,
  register,
  setValue,
}) {
  return (
    <div className={baseClasses.div}>
      <OnlyColorInput
        setValue={setValue}
        backgroundColor={backgroundColor}
        token={token}
      />

      <InputContainer token={token} isTypeInverse>
        <InputContainer.InputTxt>{title}</InputContainer.InputTxt>

        <InputContainer.Input
          {...register("background_color")}
          LeftIcon={null}
          placeholderText="#E7D7B5AA"
        />
        <InputContainer.InputTxt isCaption>{subTitle}</InputContainer.InputTxt>
      </InputContainer>
    </div>
  );
}

export default ColorInput;
