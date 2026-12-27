import Button from "../../ui/molecules/Button";
import IconDoutone from "../../ui/atoms/IconDoutone";

import { NavLink } from "react-router-dom";
import { useGetKpis } from "../../features/dashboard/utils/useGetKpis";
import {
  SettingsMinimalisticIcon,
  BellIcon,
  PaletteRoundIcon,
  ChartSquareIcon,
  InfoCircleIcon,
} from "@solar-icons/react/line-duotone";

const tempNavigationButtonsContent = [
  {
    to: "/app/settings",
    icon: SettingsMinimalisticIcon,
    content: "General",
    end: true,
  },
  {
    to: "notifications",
    icon: BellIcon,
    content: "Notifacation",
    end: false,
  },
  {
    to: "customazation",
    icon: PaletteRoundIcon,
    content: "Customazation",
    end: false,
  },
  {
    to: "kpi-management/",
    icon: ChartSquareIcon,
    content: "KPI Management",
    end: false,
  },
  {
    to: "about-us",
    icon: InfoCircleIcon,
    content: "About Us",
    end: false,
  },
];

const baseClasses = {
  nav: `
  flex flex-col shrink-0
  items-start justify-start
  h-full
  gap-8
  px-4 
  pr-7
  pb-4
  border-r
  `,

  navLink: `
  w-full
  group
  `,

  button: `
  justify-start
  w-full
  `,
};

function NavigationButtons() {
  const { data: kpis, isPending } = useGetKpis();

  const firstKpiId = kpis?.[0]?.id;

  return tempNavigationButtonsContent.map((content) => {
    const to =
      content.content === "KPI Management"
        ? firstKpiId
          ? `kpi-management/${firstKpiId}`
          : "#"
        : content.to;

    return (
      <NavLink
        key={content.content}
        className={baseClasses.navLink}
        to={to}
        end={content.end}
      >
        <Button
          isTypeInverse
          className={baseClasses.button}
          token="lg"
          disabled={
            content.content === "KPI Management" && (isPending || !firstKpiId)
          }
        >
          <IconDoutone isTypeInverse Icon={content.icon} size={20} />
          {content.content}
        </Button>
      </NavLink>
    );
  });
}

export default NavigationButtons;
