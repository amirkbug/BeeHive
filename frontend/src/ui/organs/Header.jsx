import RadioButton from "../atoms/CheckBox";
import SearchComponent from "../../features/search/SearchComponent";
import Notifications from "./Notifications";

import { useThemeContext } from "../../contexts/ThemeContext";

//Base classes
const baseClasses = {
  header: `
  flex flex-row
  items-center justify-between
  w-full
  py-2
  pl-2 pr-2
  
  rounded-lg
  transition-all
  hover:shadow-200-BoxShadowM

  bg-primary-100
  dark:bg-secondary-500
  `,

  div: `
  flex flex-row
  items-center justify-end
  gap-2
  `,
};

function Header() {
  const { isLightMode, handleDarkMode } = useThemeContext();

  //Error boundry

  //Component itself
  return (
    <header className={baseClasses.header}>
      <SearchComponent />
      <div className={baseClasses.div}>
        <Notifications />
        <RadioButton
          type="darkMode"
          checked={isLightMode}
          onChange={(e) => handleDarkMode(e.target.checked)}
        />
      </div>
    </header>
  );
}

export default Header;
