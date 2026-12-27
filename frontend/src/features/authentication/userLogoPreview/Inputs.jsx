import InputContainer from "../../../ui/molecules/InputContainer";

import { UserCircleIcon, LetterIcon } from "@solar-icons/react/line-duotone";

function Inputs({ email, username }) {
  return (
    <>
      <InputContainer isTypeInverse token="sm">
        <InputContainer.Input
          placeholderText={username}
          LeftIcon={UserCircleIcon}
          disabled
        />
      </InputContainer>
      <InputContainer isTypeInverse token="sm">
        <InputContainer.Input
          placeholderText={email}
          LeftIcon={LetterIcon}
          disabled
        />
      </InputContainer>
    </>
  );
}

export default Inputs;
