import {
  AltArrowRightIcon as AltArrowRightIconBold,
  AltArrowDownIcon as AltArrowDownIconBold,
  AltArrowUpIcon as AltArrowUpIconBold,
  AltArrowLeftIcon as AltArrowLeftIconBold,
} from "@solar-icons/react/bold";

import {
  AltArrowRightIcon as AltArrowRightIconLinear,
  AltArrowDownIcon as AltArrowDownIconLinear,
  AltArrowUpIcon as AltArrowUpIconLinear,
  AltArrowLeftIcon as AltArrowLeftIconLinear,
} from "@solar-icons/react/linear";

//Objects for diffrent variations
const tokens = {
  sm: "size-4",
  md: "size-5",
  lg: "size-6",
};

const icons = {
  right: {
    bold: AltArrowRightIconBold,
    linear: AltArrowRightIconLinear,
  },
  down: {
    bold: AltArrowDownIconBold,
    linear: AltArrowDownIconLinear,
  },
  up: {
    bold: AltArrowUpIconBold,
    linear: AltArrowUpIconLinear,
  },
  left: {
    bold: AltArrowLeftIconBold,
    linear: AltArrowLeftIconLinear,
  },
};

//Base classes
const baseClasses = {
  span: `
  relative
  inline-flex
  shrink-0
  animated-icon
  `,
  linearIcon: `
  opacity-100
  group-hover:opacity-0 group-disabled:opacity-0
  linear-icon
  `,
  boldIcon: `
  opacity-0
  group-hover:opacity-100 group-disabled:opacity-100
  bold-icon
  `,
};

function AnimatedIcon({ token = "md", position = "down", className = "" }) {
  //Error boundry
  const selectedToken = tokens[token] ?? tokens.md;
  const selectedPosition = icons[position] ? position : "down";

  const BoldIcon = icons[selectedPosition].bold;
  const LinearIcon = icons[selectedPosition].linear;

  //Base style
  const iconsBaseClasses = `absolute group-hover:opacity-70  inset-0 transition-opacity duration-150`;

  //Component itself
  return (
    <span
      className={`
        ${baseClasses.span}
        ${selectedToken}
        ${className}
      `}
    >
      <LinearIcon
        className={`
          ${baseClasses.linearIcon}
          ${iconsBaseClasses}
        `}
        size="100%"
        aria-hidden="true"
      />

      <BoldIcon
        className={`
          ${baseClasses.boldIcon}
          ${iconsBaseClasses}
        `}
        size="100%"
        aria-hidden="true"
      />
    </span>
  );
}

export default AnimatedIcon;
