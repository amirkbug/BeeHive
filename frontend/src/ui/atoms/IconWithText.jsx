import { TargetIcon } from "@solar-icons/react/linear";
import IconDoutone from "./IconDoutone";
import { useThemeContext } from "../../contexts/ThemeContext";

const baseClasses = {
  span: `
     flex flex-row
     items-center
     gap-1
     text-12px
    `,
};

function IconWithText({ Icon = TargetIcon, title = "Database" }) {
  const { selectedTypeInverse } = useThemeContext();
  return (
    <span className={baseClasses.span}>
      <p>{title}</p>
      <IconDoutone type={selectedTypeInverse} Icon={Icon} size={18} />
    </span>
  );
}

export default IconWithText;
