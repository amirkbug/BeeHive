import ColorInput from "../../../ui/organs/ColorInput";

function EditBackgroundColor({ register, backgroundColor, setValue }) {
  return (
    <ColorInput
      setValue={setValue}
      backgroundColor={backgroundColor}
      register={register}
      title="Background color"
      subTitle="Profile background color."
      token="lg"
    />
  );
}

export default EditBackgroundColor;
