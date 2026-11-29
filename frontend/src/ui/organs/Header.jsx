import RadioButton from "../atoms/RadioButton";
import SearchIconV2Component from "../molecules/SearchIconV2Component";
import Notifications from "./Notifications";

import { useThemeContext } from "../../contexts/ThemeContext";

//Objects for diffrent variations

const types = {
  primary: "bg-primary-100",
  secondary: "bg-secondary-500",
};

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
  `,

  div: `
  flex flex-row
  items-center justify-end
  gap-2
  `,
};

function Header() {
  const { isLightMode, handleDarkMode, type } = useThemeContext();

  //Error boundry
  const selectedType = Object.hasOwn(types, type) ? type : "primary";

  //Component itself
  return (
    <header
      className={`
        ${baseClasses.header}
        ${types[selectedType]}
      `}
    >
      {/* <SearchIcon type={selectedTypeInverse} /> */}
      <SearchIconV2Component />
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
