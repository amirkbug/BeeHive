import { MoonIcon, Sun2Icon } from "@solar-icons/react/linear";

const tokens = {
  sm: {
    conatainerSize: "h-5 w-9",
    thumbSize: "size-4",
    translateAmount: "checked:translate-x-4",
  },
  md: {
    conatainerSize: "h-6 w-11",
    thumbSize: "size-5",
    translateAmount: "checked:translate-x-5",
  },
  lg: {
    conatainerSize: "h-7 w-13",
    thumbSize: "size-6",
    translateAmount: "checked:translate-x-6",
  },
  darkMode: {
    conatainerSize: "h-6 w-11",
    thumbSize: "size-5",
    translateAmount: "checked:translate-x-5",
    iconProperties: {
      iconSize: 15,
      iconColor: {
        iconColorLight: "var(--color-primary-100)",
        iconColorDark: "var(--color-secondary-500)",
      },
    },
  },
};

const baseClasses = {
  containerBase: `
    relative
    flex flex-row
    items-center justify-between
    p-0.5
    rounded-full
    transition-all
  `,

  inputBase: `
    absolute
    rounded-full
    transition-all
    cursor-pointer appearance-none
  `,

  containerTheme: `
    bg-secondary-500
    has-checked:bg-accent-100

    dark:bg-primary-100
    dark:has-checked:bg-accent-100
  `,

  inputTheme: `
    bg-primary-100
    hover:shadow-200-BoxShadowM
    checked:hover:shadow-200

    dark:bg-secondary-500
    dark:hover:shadow-200-BoxShadowM
    dark:checked:hover:shadow-200
  `,

  containerDarkMode: `
    bg-secondary-500
    shadow-100-BoxShadowM
    hover:shadow-300-BoxShadowM
    has-checked:bg-primary-100
  `,

  inputDarkMode: `
    bg-primary-100
    shadow-200
    checked:bg-secondary-500
  `,
};

function CheckBox({
  type = "",
  token = "sm",
  checked = false,
  onChange = () => {},
  disabled = false,
}) {
  const isDarkMode = type === "darkMode";

  const selectedToken = isDarkMode
    ? tokens.darkMode
    : (tokens[token] ?? tokens.sm);

  return (
    <div
      className={`
        ${baseClasses.containerBase}
        ${
        isDarkMode
        ? baseClasses.containerDarkMode
        : baseClasses.containerTheme
        }
        ${selectedToken.conatainerSize}
      `}
    >
      {isDarkMode && (
        <Sun2Icon
          color={selectedToken.iconProperties.iconColor.iconColorDark}
          size={selectedToken.iconProperties.iconSize}
          className="
            pl-1
          "
        />
      )}

      <input
        type="checkbox"
        checked={checked}
        disabled={disabled}
        onChange={(e) => onChange(e.target.checked)}
        className={`
          disabled:cursor-not-allowed disabled:opacity-50
          ${baseClasses.inputBase}
          ${isDarkMode ? baseClasses.inputDarkMode : baseClasses.inputTheme}
          ${selectedToken.thumbSize}
          ${selectedToken.translateAmount}
        `}
      />

      {isDarkMode && (
        <MoonIcon
          color={selectedToken.iconProperties.iconColor.iconColorLight}
          size={selectedToken.iconProperties.iconSize}
          className="
            pr-1
          "
        />
      )}
    </div>
  );
}

export default CheckBox;
