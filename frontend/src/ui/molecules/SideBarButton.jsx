import FloatingButton from "../atoms/FloatingButton";
import Button from "./Button";

import { HomeIcon } from "@solar-icons/react/line-duotone";

//Base classes
const baseClasses = {
  div: `
  flex flex-row
  translate-x-2
  `,

  floatingButton: `
  group-hover/sidebar:opacity-0
  `,

  button: `
  absolute
  items-center justify-start
  w-0!
  opacity-0
  group-[.active]:ring-1 group-[.active]:ring-accent-100 group-hover/sidebar:opacity-100 group-hover/sidebar:w-72.75!     
  `,
};

function SideBarButton({
  children,
  Icon = HomeIcon,
  className = "",
  isTypeInverse = false,
}) {
  //Component itself
  return (
    <div className={baseClasses.div}>
      <FloatingButton
        isTypeInverse={isTypeInverse}
        className={baseClasses.floatingButton}
        Icon={Icon}
        token="sm"
      />
      <Button
        isTypeInverse={isTypeInverse}
        className={`
          ${baseClasses.button}
          ${className}
        `}
      >
        {children}
      </Button>
    </div>
  );
}

export default SideBarButton;
