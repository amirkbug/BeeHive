import { DangerTriangleIcon } from "@solar-icons/react/linear";
import { Tooltip } from "react-tooltip";

const base = {
  tooltip: `
    w-fit max-w-1/2
    min-w-0
    px-3 py-2
    rounded-lg
    text-xs leading-5
    whitespace-normal
    shadow-lg
    dark:text-secondary-500! dark:bg-primary-100!
    `,

  icon: `
    text-red-500
    transition-opacity
    hover:opacity-60!
    `,
};

function CustomTooltip({
  message = "Something.",
  place = "right",
  Icon = DangerTriangleIcon,
}) {
  return (
    <>
      <Tooltip
        id="my-tooltip"
        place={place}
        positionStrategy="fixed"
        className={base.tooltip}
      />

      <Icon
        size={16}
        data-tooltip-id="my-tooltip"
        data-tooltip-content={message}
        className={base.icon}
      />
    </>
  );
}

export default CustomTooltip;
