import { BellIcon } from "@solar-icons/react/linear";

const baseClasses = {
  section: `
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
  return (
    <section
      className={`
        ${baseClasses.section}
        ${isInverse ? "text-secondary-300 dark:text-primary-300" : "dark:text-secondary-300 text-primary-300"}
      `}
    >
      {Icon ? <Icon size={32} /> : ""}

      <p className={baseClasses.p}>{title}</p>

      <p className={baseClasses.secondP}>{description}</p>
    </section>
  );
}

export default NoData;
