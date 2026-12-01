import AuthenticationLayout from "../features/authentication/AuthenticationLayout";
import PageNotFoundComponent from "../ui/organs/PageNotFoundComponent";

import { Rocket2Icon } from "@solar-icons/react/linear/rocket-2";

const baseClasses = {
  div: `
    z-10
    `,
};

function CommingSoon() {
  return (
    <AuthenticationLayout>
      <AuthenticationLayout.FrameRing />
      <AuthenticationLayout.Overlay />
      <div className={baseClasses.div}>
        <PageNotFoundComponent
          Icon={Rocket2Icon}
          title="Coming Soon"
          description="This feature is currently under development. Stay tuned for upcoming updates"
        />
      </div>
    </AuthenticationLayout>
  );
}

export default CommingSoon;
