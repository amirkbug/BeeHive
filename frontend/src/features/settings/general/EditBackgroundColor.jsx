import ColorInput from "../../../ui/organs/ColorInput";

function EditBackgroundColor({ defaultColor, mutate, isPending }) {
  function handleBackgroundColor(value) {
    mutate({
      background_color: value,
    });
  }
  return (
    <ColorInput
      onSave={handleBackgroundColor}
      isPending={isPending}
      defaultColor={defaultColor}
      title="Background color"
      subTitle="Profile background color."
      token="lg"
    />
  );
}

export default EditBackgroundColor;
