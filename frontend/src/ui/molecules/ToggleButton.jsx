import Button from "./Button";
const baseClasses = {
  button: `
  group-[.active]:opacity-80 group-[.active]:scale-95
  `,
};

function ToggleButton({
  children,
  onClick,
  isReverse = false,
  className = "",
}) {
  return (
    <Button
      className={`
        ${baseClasses.button}
        ${className}
      `}
      token="sm"
      isTypeInverse={isReverse}
      onClick={onClick}
    >
      {children}
    </Button>
  );
}

export default ToggleButton;
