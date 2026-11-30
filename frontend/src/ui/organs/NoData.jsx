import { BellIcon } from "@solar-icons/react/linear";
import { useThemeContext } from "../../contexts/ThemeContext";

const baseClasses = {
  div: `
    flex flex-col
    items-center
    gap-2
    py-8
    `,

  p: `
    font-semibold
    `,

  secondP: `
    text-sm
    `,
};

function NoData({
  Icon = BellIcon,
  title = "Youre all caught up!",
  description = "No notifications to show right now.",
  isInverse = false,
}) {
  const { type, selectedTypeInverse } = useThemeContext();
  const selectedType = isInverse ? selectedTypeInverse : type;

  return (
    <section
      className={`
        ${baseClasses.div}
        ${selectedType === "primary" ? "text-secondary-500" : "text-primary-100"}
      `}
    >
      {Icon ? <Icon size={32} /> : ""}

      <p className={baseClasses.p}>{title}</p>

      <p className={baseClasses.secondP}>{description}</p>
    </section>
  );
}

export default NoData;
