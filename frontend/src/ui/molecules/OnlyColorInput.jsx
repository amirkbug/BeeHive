import ColorPicker from "./ColorPicker";
import OnlyColorButton from "../atoms/OnlyColorButton";

import { useOutsideClick } from "../../hooks/useOutsideClick";
import { useState } from "react";

const baseClasses = {
  wrapper: `
    relative
    inline-flex
    shrink-0
    pl-2
  `,
};

function OnlyColorBackground({ token = "md", backgroundColor, setValue }) {
  const [isOpen, setIsOpen] = useState(false);
  const [previewColor, setPreviewColor] = useState(backgroundColor);

  function handleClose() {
    if (!isOpen) {
      return;
    }
    setValue("background_color", previewColor, {
      shouldDirty: true,
    });
    setIsOpen(false);
  }

  function handleColorPicker(value) {
    setPreviewColor(value);
  }

  const ref = useOutsideClick(handleClose);

  return (
    <div ref={ref} className={baseClasses.wrapper}>
      <OnlyColorButton
        setIsOpen={setIsOpen}
        token={token}
        selectedColor={previewColor}
      />

      <ColorPicker
        onColorChange={handleColorPicker}
        selectedColor={previewColor}
        className={`
          transition-all duration-200 ease-out
          ${
          isOpen
          ? "opacity-100 scale-100 pointer-events-auto"
          : "opacity-0 scale-95 pointer-events-none"
          }
        `}
      />
    </div>
  );
}

export default OnlyColorBackground;
