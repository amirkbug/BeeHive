import Notification from "../molecules/Notification";
import NoData from "./NoData";

import { createPortal } from "react-dom";
import { useOutsideClick } from "../../hooks/useOutsideClick";
import { AnimatePresence, motion } from "motion/react";
import { fadeMotion } from "../../utils/motionPresets";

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
    dark:bg-primary-100
    bg-secondary-500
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
function NotificationsWrapper({ notificationsData = [], isOpen, onClose }) {
  const ref = useOutsideClick(onClose, false);
  return createPortal(
    <AnimatePresence>
      {isOpen && (
        <motion.article
          ref={ref}
          className={`
            ${baseClasses.article}
          `}
          {...fadeMotion}
        >
          <div className={baseClasses.secondDiv}>
            {notificationsData.length !== 0 ? (
              notificationsData.map((notification) => (
                <Notification
                  notificationId={notification.id}
                  key={notification.id}
                  title={notification.title}
                  description={notification.description}
                  kpiIconType={notification.type}
                  Icon={notification.icon}
                />
              ))
            ) : (
              <NoData isInverse />
            )}
          </div>
        </motion.article>
      )}
    </AnimatePresence>,
    document.body,
  );
}

export default NotificationsWrapper;
