import InputContainer from "../../../ui/molecules/InputContainer";

import { UserCircleIcon, LetterIcon } from "@solar-icons/react/line-duotone";
import { useSelector } from "react-redux";

function Inputs() {
  const { user } = useSelector((state) => state.authentication);

  return (
    <>
      <InputContainer isTypeInverse token="sm">
        <InputContainer.Input
          placeholderText={user.userName}
          LeftIcon={UserCircleIcon}
          disabled
        />
      </InputContainer>
      <InputContainer isTypeInverse token="sm">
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
