import FormContainer from "../../../ui/organs/FormContainer";
import Buttons from "./Buttons";
import Inputs from "./Inputs";
import UserProfile from "../../../ui/atoms/UserProfile";

const baseClasses = {
  button: `
  self-center
  `,
};

function UserLogoPreview() {
  return (
    <FormContainer onSubmit={() => {}}>
      <FormContainer.OpenButton opens="userLogoPreview">
        <button className={baseClasses.button}>
          <UserProfile token="lg" disabled />
        </button>
      </FormContainer.OpenButton>
      <FormContainer.Overlay />
      <FormContainer.Window name="userLogoPreview">
        <Buttons />
        <Inputs />
      </FormContainer.Window>
    </FormContainer>
  );
}

export default UserLogoPreview;
