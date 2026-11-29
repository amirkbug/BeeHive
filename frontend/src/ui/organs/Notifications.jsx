import FloatingButton from "../atoms/FloatingButton";
import NotificationsWrapper from "./NotificationsWrapper";

import { BellRingIcon } from "@solar-icons/react/line-duotone";
import { useThemeContext } from "../../contexts/ThemeContext";
import { useState } from "react";

function Notifications() {
  const { notificationsData, selectedTypeInverse } = useThemeContext();
  const [isOpen, setIsOpen] = useState(false);

  function handleClick(e) {
    e.stopPropagation();
    setIsOpen(!isOpen);
  }

  function handleClose() {
    setIsOpen(false);
  }

  return (
    <>
      <FloatingButton
        type={selectedTypeInverse}
        token="sm"
        Icon={BellRingIcon}
        onClick={handleClick}
      />

      <NotificationsWrapper
        isOpen={isOpen}
        notificationsData={notificationsData}
        onClose={handleClose}
      />
    </>
  );
}

export default Notifications;
