import AuthenticationLayout from "../features/authentication/AuthenticationLayout";
import { Navigate } from "react-router-dom";
import { useSelector } from "react-redux";

function Authentication() {
  const { isLoggedIn } = useSelector((state) => state.authentication);

  if (isLoggedIn) {
    return <Navigate to="/app/dashboard" replace />;
  }

  return (
    <AuthenticationLayout>
      <AuthenticationLayout.FrameRing />
      <AuthenticationLayout.Overlay />
      <AuthenticationLayout.HoverLogo />

      <AuthenticationLayout.Login />
      <AuthenticationLayout.SignUp />
      <AuthenticationLayout.ForgotPassword />
    </AuthenticationLayout>
  );
}

export default Authentication;
