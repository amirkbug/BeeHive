import Notification from "../molecules/Notification";
import NoNotificationsHere from "./NoData";

import { createPortal } from "react-dom";
import { useOutsideClick } from "../../hooks/useOutsideClick";
import { useThemeContext } from "../../contexts/ThemeContext";

const baseClasses = {
  article: `
    absolute
    right-0
    top-0
    m-10
    mt-22
    max-w-130.75
    flex flex-col
    w-full
    rounded-lg
    shadow-200-BoxShadowM
    transition-all
    `,

  secondDiv: `
    relative
    flex flex-col
    items-center justify-baseline
    w-full
    p-5
    rounded-lg
    z-10
  `,
};
function NotificationsWrapper({ notificationsData, isOpen, onClose }) {
  const ref = useOutsideClick(onClose, false);
  const { type } = useThemeContext();

  return createPortal(
    <article
      ref={ref}
      className={`
        ${baseClasses.article}
        ${type === "primary" ? "bg-primary-100" : "bg-secondary-500"}
        ${isOpen ? "pointer-events-auto opacity-100" : "pointer-events-none opacity-0"}
      `}
    >
      <div className={baseClasses.secondDiv}>
        {notificationsData.length !== 0 ? (
          notificationsData.map((notification) => (
            <Notification
              type={type}
              notificationId={notification.id}
              key={notification.id}
              title={notification.title}
              description={notification.description}
              kpiIconType={notification.type}
              Icon={notification.icon}
            />
          ))
        ) : (
          <NoNotificationsHere />
        )}
      </div>
    </article>,
    document.body,
  );
}

export default NotificationsWrapper;
