//Objects for customize variations
const tokens = {
  sm: "text-12px px-2 py-1",
  md: "text-14px px-3 py-2",
  lg: "text-16px px-4 py-3",
};

const types = {
  destructive: `
  text-destructive-500
  bg-primary-100
  inset-ring-0
  hover:shadow-200-destructure-BoxShadowM
  active:inset-ring-destructive-400 active:inset-ring-1 active:shadow-none active:scale-95
  focus-visible:inset-ring-destructive-400
  
  dark:bg-secondary-500
  `,

  success: `
  text-success-500
  bg-primary-100
  inset-ring-0
  hover:shadow-200-success-BoxShadowM
  active:inset-ring-success-400 active:inset-ring-1 active:shadow-none active:scale-95
  focus-visible:inset-ring-success-400

  dark:text-success-400
  dark:bg-secondary-500
  `,

  warning: `
  text-warning-500
  bg-primary-100
  inset-ring-0
  hover:shadow-200-BoxShadowM
  active:inset-ring-accent-100 active:inset-ring-1 active:shadow-none active:scale-95
  focus-visible:inset-ring-accent-100

  dark:text-warning-300
  dark:bg-secondary-500
  `,

  outline: `
  text-secondary-500
  inset-ring-1 inset-ring-secondary-300
  hover:inset-ring-0 hover:shadow-200-BoxShadowM hover:bg-primary-100
  active:inset-ring-accent-100 active:inset-ring-1 active:shadow-none active:bg-transparent active:scale-95
  focus-visible:inset-ring-accent-100

 
  dark:text-primary-100
  dark:inset-ring-primary-300
  dark:hover:bg-secondary-500
  
  `,

  ghost: `
  text-secondary-300
  hover:text-secondary-500
  active:text-secondary-500 active:scale-95
  focus-visible:text-secondary-500

  dark:text-primary-300
  dark:hover:text-primary-100
  dark:active:text-primary-100
  dark:focus-visible:text-primary-300
  `,
};

//Base classes
const baseClasses = {
  button: `
  group
  flex flex-row justify-center items-center
  w-fit h-fit
  gap-1
  rounded-lg
  transition-all
  cursor-pointer
  focus-visible:outline-none
  focus-visible:inset-ring-1
  group-[.active]:ring-1 group-[.active]:ring-accent-100
 
  outline-0
  inset-ring-0
  hover:shadow-200-BoxShadowM
  active:inset-ring-accent-100 active:shadow-none active:inset-ring-1 active:scale-95
  focus-visible:inset-ring-accent-100

  disabled:cursor-not-allowed
  disabled:shadow-none
  disabled:scale-100
  disabled:inset-ring-0
  `,
};

function Button({
  token = "md",
  children,
  isTypeInverse = false,
  type = "",
  disabled = false,
  className = "",
  htmlType = "button",
  ...props
}) {
  const selectedToken = tokens[token] ?? tokens.md;
  const selectedType = types[type] ?? "";
  const hasType = type === "" ? false : true;

  const themeClasses = isTypeInverse
    ? `
      text-primary-100
      bg-secondary-500

      dark:text-secondary-500
      dark:bg-primary-100
    `
    : `
      text-secondary-500
      bg-primary-100

      dark:text-primary-100
      dark:bg-secondary-500
    `;

  return (
    <button
      {...props}
      type={htmlType}
      disabled={disabled}
      className={`
        ${baseClasses.button}
        ${selectedToken}
        ${selectedType}
        ${hasType ? type : themeClasses}
        ${className}
      `}
    >
      {children}
    </button>
  );
}

export default Button;
