import IconDoutone from "../atoms/IconDoutone";
import ToggleButton from "../molecules/ToggleButton";

import { useSearchParams } from "react-router-dom";

function NavigationButton({
  selectedTypeInverse,
  content,
  isReverse = false,
  paramName,
}) {
  const [searchParams, setSearchParams] = useSearchParams();

  const isActive = searchParams.get(paramName) === content.to;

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
        <IconDoutone Icon={content.Icon} size={16} type={selectedTypeInverse} />
      </ToggleButton>
    </a>
  );
}

export default NavigationButton;
