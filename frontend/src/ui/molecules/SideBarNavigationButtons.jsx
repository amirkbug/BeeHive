import Logo from "../atoms/Logo";
import Line from "../atoms/Line";
import UserLogoPreview from "../../features/authentication/userLogoPreview/UserLogoPreview";
import SideBarButton from "./SideBarButton";
import IconDoutone from "../atoms/IconDoutone";

import { NavLink, Link } from "react-router-dom";
import {
  HomeIcon,
  ChartIcon,
  DatabaseIcon,
} from "@solar-icons/react/line-duotone";

//Base classes
const baseClasses = {
  section: `
  flex flex-col
  items-center justify-start
  h-full w-full
  gap-2
  px-2 py-10
  rounded-lg
  items-start
  min-w-14
  transition-all
  group-hover/sidebar:min-w-80.5 group-hover/sidebar:shadow-300-BoxShadowM
  sidebar-main
  bg-primary-100
  dark:bg-secondary-500
  `,

  logo: `
  self-center
  `,

  line: `
  bg-secondary-500/10!
  dark:bg-primary-100/10!
  `,

  navLink: `
  group
  `,
};

function SideBarNavigationButtons() {
  return (
    <section
      className={`
        ${baseClasses.section}
      `}
    >
      <Link to="/app/aboutus" className={baseClasses.logo}>
        <Logo logoType="secondary" type="primary" token="xl" />
      </Link>
      <Line className={baseClasses.line} orientation="vertical" />

      <UserLogoPreview />

      <NavLink
        className={baseClasses.navLink}
        to="/app/dashboard?period=weekly"
      >
        <SideBarButton isTypeInverse Icon={HomeIcon}>
          <IconDoutone isTypeInverse Icon={HomeIcon} size={20} />
          Home
        </SideBarButton>
      </NavLink>
      <NavLink className={baseClasses.navLink} to="/app/data">
        <SideBarButton isTypeInverse Icon={DatabaseIcon}>
          <IconDoutone Icon={DatabaseIcon} isTypeInverse size={20} />
          Data
        </SideBarButton>
      </NavLink>
      <NavLink className={baseClasses.navLink} to="/app/analytics">
        <SideBarButton isTypeInverse Icon={ChartIcon}>
          <IconDoutone isTypeInverse Icon={ChartIcon} size={20} />
          Analytics
        </SideBarButton>
      </NavLink>
    </section>
  );
}

export default SideBarNavigationButtons;
