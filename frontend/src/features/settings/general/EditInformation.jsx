import IconDoutone from "../../../ui/atoms/IconDoutone";
import InputContainer from "../../../ui/molecules/InputContainer";
import EditBackgroundColor from "./EditBackgroundColor";
import EditProfile from "./EditProfile";

import {
  UserCircleIcon,
  LetterIcon,
  LockPasswordIcon,
} from "@solar-icons/react/line-duotone";
import { Pen2Icon } from "@solar-icons/react/linear";
import { useNavigate } from "react-router-dom";

function EditInformation({
  backgroundColor,
  profilePic,
  email,
  register,
  setValue,
}) {
  const navigate = useNavigate();

  return (
    <>
      <EditProfile
        register={register}
        backgroundColor={backgroundColor}
        profilePic={profilePic}
      />
      <InputContainer token="lg" isTypeInverse>
        <InputContainer.Input
          {...register("username")}
          LeftIcon={UserCircleIcon}
          id="userName"
          placeholderText="Username"
        />
      </InputContainer>
      <InputContainer token="lg" isTypeInverse>
        <InputContainer.Input
          LeftIcon={LetterIcon}
          disabled
          placeholderText={email}
        >
          <InputContainer.InputRightContent>
            <IconDoutone
              onCLick={() => navigate("/comming-soong")}
              Icon={Pen2Icon}
              isTypeInverse
              size={20}
            />
          </InputContainer.InputRightContent>
        </InputContainer.Input>
      </InputContainer>
      <InputContainer token="lg" isTypeInverse>
        <InputContainer.Input
          LeftIcon={LockPasswordIcon}
          id="password"
          disabled
          placeholderText="*******"
        >
          <InputContainer.InputRightContent>
            <IconDoutone
              onCLick={() => navigate("/change-password")}
              Icon={Pen2Icon}
              isTypeInverse
              size={20}
            />
          </InputContainer.InputRightContent>
        </InputContainer.Input>
      </InputContainer>
      <EditBackgroundColor
        backgroundColor={backgroundColor}
        register={register}
        setValue={setValue}
      />
    </>
  );
}

export default EditInformation;
