import IconDoutone from "../atoms/IconDoutone";
import ToggleButton from "../molecules/ToggleButton";

import { useSearchParams } from "react-router-dom";

function NavigationButton({ content, isReverse = false, paramName }) {
  const [searchParams, setSearchParams] = useSearchParams();

  const isActive = searchParams.get(paramName)
    ? searchParams.get(paramName) === content.to
    : content.to === "weekly";

  function handleClick() {
    setSearchParams({ [paramName]: content.to });
  }

  return (
    <a
      className={`
        group
        ${isActive ? "active" : ""}
      `}
    >
      <ToggleButton isReverse={isReverse} onClick={handleClick}>
        <p>{content.title}</p>
        <IconDoutone isTypeInverse={isReverse} Icon={content.Icon} size={16} />
      </ToggleButton>
    </a>
  );
}

export default NavigationButton;
