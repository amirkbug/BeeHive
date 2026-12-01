import IconDoutone from "../../../ui/atoms/IconDoutone";
import InputContainer from "../../../ui/molecules/InputContainer";
import EditBackgroundColor from "./EditBackgroundColor";
import EditProfile from "./EditProfile";

import {
  UserCircleIcon,
  LetterIcon,
  LockPasswordIcon,
} from "@solar-icons/react/line-duotone";
import { useThemeContext } from "../../../contexts/ThemeContext";
import { editPicAndUsername } from "../../authentication/authenticationSlice";
import { useDispatch, useSelector } from "react-redux";
import { Pen2Icon } from "@solar-icons/react/linear";
import { useNavigate } from "react-router-dom";

function EditInformation() {
  const { selectedTypeInverse } = useThemeContext();
  const {
    user: { gmail, userName },
  } = useSelector((state) => state.authentication);

  const dispatch = useDispatch();
  const navigate = useNavigate();

  function handleUpdate(e, field) {
    const { value } = e.target;
    if (!value) {
      return;
    }
    dispatch(editPicAndUsername({ [field]: value }));
  }

  return (
    <>
      <EditProfile />
      <InputContainer token="lg" type={selectedTypeInverse}>
        <InputContainer.Input
          LeftIcon={UserCircleIcon}
          id="userName"
          defaultValue={userName}
          onBlur={(e) => handleUpdate(e, "userName")}
          placeholderText="Username"
        />
      </InputContainer>
      <InputContainer token="lg" type={selectedTypeInverse}>
        <InputContainer.Input
          LeftIcon={LetterIcon}
          disabled
          placeholderText={gmail}
        >
          <InputContainer.InputRightContent>
            <IconDoutone
              onCLick={() => navigate("/comming-soong")}
              Icon={Pen2Icon}
              type={selectedTypeInverse}
              size={20}
            />
          </InputContainer.InputRightContent>
        </InputContainer.Input>
      </InputContainer>
      <InputContainer token="lg" type={selectedTypeInverse}>
        <InputContainer.Input
          LeftIcon={LockPasswordIcon}
          id="password"
          disabled
          placeholderText="*******"
        >
          <InputContainer.InputRightContent>
            <IconDoutone
              onCLick={() => navigate("/comming-soong")}
              Icon={Pen2Icon}
              type={selectedTypeInverse}
              size={20}
            />
          </InputContainer.InputRightContent>
        </InputContainer.Input>
      </InputContainer>
      <EditBackgroundColor />
    </>
  );
}

export default EditInformation;
