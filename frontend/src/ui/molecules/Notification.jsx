import KpiIcon from "../atoms/KpiIcon";

import { DatabaseIcon, TrashBin2Icon } from "@solar-icons/react/linear";
import { notificationIconName } from "../../utils/uiHelpesrs";
import { useThemeContext } from "../../contexts/ThemeContext";

const baseClasses = {
  section: `
    flex flex-row
    items-center justify-between
    py-2
    border-b 
    w-full
    gap-2
    `,

  div: `
    flex flex-col
    items-start justify-between
    text-[10px]
    `,

  h2: `
    font-semibold
    `,

  trashIcon: `
    transition-all
    hover:opacity-50 active:scale-90
    cursor-pointer
    shrink-0
    `,
};

function Notification({
  kpiIconType = "success",
  Icon = DatabaseIcon,
  title = "Data Source Connected Successfully",
  description = "Your data source has been connected successfully. BeeHive is now syncing your data and updating your dashboard metrics.",
  type = "primary",
  notificationId,
}) {
  const selectedIcon = notificationIconName(Icon);
  const { handleDeleteNotification } = useThemeContext();

  function handleDelete(e) {
    e.stopPropagation();
    handleDeleteNotification(notificationId);
  }

  return (
    <section
      className={`
        ${baseClasses.section}
        ${type === "primary" ? "text-primary-100 border-b-primary-100/20" : "text-secondary-500 border-b-secondary-500/10"}
      `}
    >
      <KpiIcon token="lg" type={kpiIconType} Icon={selectedIcon} />
      <div className={baseClasses.div}>
        <h2
          className={`
            text-[10px]
            ${baseClasses.h2}
          `}
        >
          {title}
        </h2>
        <p>{description}</p>
      </div>
      <TrashBin2Icon
        className={baseClasses.trashIcon}
        color="var(--color-destructive-500)"
        size={20}
        onClick={handleDelete}
      />
    </section>
  );
}

export default Notification;
