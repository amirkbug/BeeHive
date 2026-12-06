import { HomeIcon } from "@solar-icons/react/line-duotone";

//Base classes
const baseClasses = {
  icon: `
  transition-all
  hover:opacity-60 active:scale-90
  cursor-pointer
  `,
};

function IconDoutone({
  Icon = HomeIcon,
  size = 20,
  isTypeInverse = false,
  className = "",
  onCLick = () => {},
}) {
  return (
    <Icon
      onClick={onCLick}
      secondaryColor="var(--color-accent-100)"
      className={`
        ${baseClasses.icon}
        ${isTypeInverse ? "dark:text-secondary-500 text-primary-100" : "text-secondary-500 dark:text-primary-100"}
        ${className}
      `}
      secondaryOpacity={1}
      size={size}
    />
  );
}

export default IconDoutone;
