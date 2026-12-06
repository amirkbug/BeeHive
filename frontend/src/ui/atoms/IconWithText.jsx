import IconDoutone from "./IconDoutone";

import { TargetIcon } from "@solar-icons/react/linear";

const baseClasses = {
  span: `
     flex flex-row
     items-center
     gap-1
     text-12px
    `,
};

function IconWithText({
  Icon = TargetIcon,
  isTypeInverse = false,
  title = "Database",
}) {
  return (
    <span className={baseClasses.span}>
      <p>{title}</p>
      <IconDoutone isTypeInverse={isTypeInverse} Icon={Icon} size={18} />
    </span>
  );
}

export default IconWithText;
