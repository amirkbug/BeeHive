import InputContainer from "../../../ui/molecules/InputContainer";
import { useThemeContext } from "../../../contexts/ThemeContext";
import { UserCircleIcon, LetterIcon } from "@solar-icons/react/line-duotone";
import { useSelector } from "react-redux";

function Inputs() {
  const { selectedTypeInverse } = useThemeContext();
  const { user } = useSelector((state) => state.authentication);

  return (
    <>
      <InputContainer token="sm" type={selectedTypeInverse}>
        <InputContainer.Input
          placeholderText={user.userName}
          LeftIcon={UserCircleIcon}
          disabled
        />
      </InputContainer>
      <InputContainer token="sm" type={selectedTypeInverse}>
        <InputContainer.Input
          placeholderText={user.gmail}
          LeftIcon={LetterIcon}
          disabled
        />
      </InputContainer>
    </>
  );
}

export default Inputs;
