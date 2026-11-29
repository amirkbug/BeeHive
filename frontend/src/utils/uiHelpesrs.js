import {
  WalletMoneyIcon,
  GraphUpIcon,
  UsersGroupRoundedIcon,
  CartLargeIcon,
  TargetIcon,
  CheckCircleIcon,
  DangerTriangleIcon,
  CloseCircleIcon,
  DatabaseIcon,
} from "@solar-icons/react/line-duotone";

export const notificationIconName = (iconName) => {
  const notificationMapping = {
    "wallet-money": WalletMoneyIcon,
    "graph-up": GraphUpIcon,
    "users-group-rounded": UsersGroupRoundedIcon,
    "cart-large": CartLargeIcon,
    "target": TargetIcon,
    "check-circle": CheckCircleIcon,
    "danger-triangle": DangerTriangleIcon,
    "close-circle": CloseCircleIcon,
  };

  return notificationMapping[iconName] ?? DatabaseIcon;
};
