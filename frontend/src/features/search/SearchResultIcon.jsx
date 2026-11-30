import {
  HomeIcon,
  DatabaseIcon,
  ChartSquareIcon,
  SettingsIcon,
  SettingsMinimalisticIcon,
  BellIcon,
  PaletteIcon,
  InfoCircleIcon,
  ShopIcon,
  CartLargeIcon,
  GraphUpIcon,
  WalletMoneyIcon,
  UsersGroupRoundedIcon,
  BuildingsIcon,
  TargetIcon,
} from "@solar-icons/react/linear";

const baseClasses = {
  span: `
  flex
  items-center justify-center
  rounded-md
  shrink-0
  size-9
  `,
};

function SearchResultIcon({ icon, selectedTypeInverse }) {
  const icons = {
    "home": HomeIcon,
    "database": DatabaseIcon,
    "chart-square": ChartSquareIcon,
    "settings": SettingsIcon,
    "settings-minimalistic": SettingsMinimalisticIcon,
    "bell": BellIcon,
    "palette": PaletteIcon,
    "info-circle": InfoCircleIcon,

    "shop": ShopIcon,
    "cart-large": CartLargeIcon,
    "graph-up": GraphUpIcon,
    "wallet-money": WalletMoneyIcon,
    "users-group-rounded": UsersGroupRoundedIcon,
    "buildings": BuildingsIcon,
    "target": TargetIcon,
  };
  const Icon = icons[icon] || DatabaseIcon;

  return (
    <span
      className={`
        ${baseClasses.span}
        ${selectedTypeInverse === "primary" ? "bg-secondary-500 text-primary-100" : "bg-primary-100 text-secondary-500"}
      `}
    >
      <Icon />
    </span>
  );
}

export default SearchResultIcon;
