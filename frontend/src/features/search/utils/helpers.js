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

export function iconMap(icon) {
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
  return Icon;
}
