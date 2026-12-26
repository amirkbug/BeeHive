import AuthenticationLayout from "../features/authentication/AuthenticationLayout";

function ChangePassPage() {
  return (
    <AuthenticationLayout initialForm="change-password">
      <AuthenticationLayout.FrameRing />
      <AuthenticationLayout.Overlay />

      <AuthenticationLayout.ChangePassword />
    </AuthenticationLayout>
  );
}

export default ChangePassPage;
