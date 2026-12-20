import IconDoutone from "../atoms/IconDoutone";
import ToggleButton from "../molecules/ToggleButton";

import { useSearchParams } from "react-router-dom";

function NavigationButton({
  content,
  isReverse = false,
  paramName,
  defaultValue = "weekly",
}) {
  const [searchParams, setSearchParams] = useSearchParams();

  const isActive = searchParams.get(paramName)
    ? searchParams.get(paramName) === content.to
    : content.to === defaultValue;

  function handleClick() {
    const newParams = new URLSearchParams(searchParams);

    newParams.set(paramName, content.to);

    setSearchParams(newParams);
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
