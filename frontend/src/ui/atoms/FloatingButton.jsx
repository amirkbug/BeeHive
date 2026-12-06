import { HomeIcon } from "@solar-icons/react/linear/home";

//Objects for diffrent variations
const tokens = {
  sm: "h-10 w-10",
  md: "h-12 w-12",
  lg: "h-14 w-14",
};

//Base classes
const baseClasses = {
  button: `
  group flex items-center inset-ring-0 justify-center gap-2.5
  rounded-full cursor-pointer transition-all
  hover:shadow-300-BoxShadowM
  active:inset-ring-1 active:inset-ring-accent-100 active:scale-95
  group-[.active]:ring-1
  group-[.active]:ring-accent-100
`,
  icon: `
  transition-colors
  `,
};

function FloatingButton({
  className = "",
  token = "md",
  Icon = HomeIcon,
  isTypeInverse = false,
  onClick,
}) {
  //Error boundry
  const size = tokens[token] ?? tokens.md;

  //Component itself
  return (
    <button
      type="button"
      onClick={onClick}
      className={`
        ${baseClasses.button}
        ${size}
        ${className}
        ${isTypeInverse ? "dark:bg-primary-100 dark:active:bg-primary-200 bg-secondary-500 active:bg-secondary-400" : "bg-primary-100 active:bg-primary-200 dark:bg-secondary-500 dark:active:bg-secondary-400"}
      `}
    >
      <Icon
        size={20}
        secondaryOpacity={1}
        secondaryColor="var(--color-accent-100)"
        className={`
          ${baseClasses.icon}
          ${isTypeInverse ? "dark:text-secondary-500 dark:group-active:text-secondary-300 dark:group-[.active]:text-secondary-300 text-primary-100 group-active:text-primary-300 group-[.active]:text-primary-300" : "text-secondary-500 group-active:text-secondary-300 group-[.active]:text-secondary-300 dark:text-primary-100 dark:group-active:text-primary-300 dark:group-[.active]:text-primary-300"}
        `}
      />
    </button>
  );
}

export default FloatingButton;
