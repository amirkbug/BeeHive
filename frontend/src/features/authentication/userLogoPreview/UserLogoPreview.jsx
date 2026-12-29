import FormContainer from "../../../ui/organs/FormContainer";
import Buttons from "./Buttons";
import Inputs from "./Inputs";
import UserProfile from "../../../ui/atoms/UserProfile";
import InnerLoading from "../../../pages/InnerLoading";

import { useGeneralSettings } from "../../settings/general/utils/useGeneralSettings";

const baseClasses = {
  button: `
  self-center
  `,

  loading: `
  self-center
  pl-1
  `,
};

function UserLogoPreview() {
  const { data, isPending, error } = useGeneralSettings();
  if (error) {
    return <UserProfile profilePic="" token="lg" disabled />;
  }

  if (isPending) {
    return (
      <div className={baseClasses.loading}>
        <InnerLoading />
      </div>
    );
  }
  return (
    <FormContainer onSubmit={() => {}}>
      <FormContainer.OpenButton opens="userLogoPreview">
        <button className={baseClasses.button}>
          <UserProfile profilePic={data.profile_pic} token="lg" disabled />
        </button>
      </FormContainer.OpenButton>
      <FormContainer.Overlay />
      <FormContainer.Window name="userLogoPreview">
        <Buttons
          profilePic={data.profile_pic}
          userBackgroundColor={data.background_color}
        />
        <Inputs email={data.email} username={data.username} />
      </FormContainer.Window>
    </FormContainer>
  );
}

export default UserLogoPreview;
