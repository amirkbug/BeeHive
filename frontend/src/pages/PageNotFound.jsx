import AuthenticationLayout from "../features/authentication/AuthenticationLayout";
import PageNotFoundComponent from "../ui/organs/PageNotFoundComponent";

function PageNotFound() {
  return (
    <AuthenticationLayout>
      <AuthenticationLayout.FrameRing />
      <AuthenticationLayout.Overlay />
      <PageNotFoundComponent />
    </AuthenticationLayout>
  );
}

export default PageNotFound;
