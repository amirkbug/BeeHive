import lightModeBackground from "../../assets/AuthenticationBackgrounds/lightModeBackground.jpeg";
import darkModeBackground from "../../assets/AuthenticationBackgrounds/darkModeBackground.jpeg";
import Logo from "../../ui/atoms/Logo";
import FormContainer from "../../ui/organs/FormContainer";
import InputContainer from "../../ui/molecules/InputContainer";
import MiniLoading from "../../ui/organs/MiniLoading";

import { createContext, useContext, useReducer } from "react";
import { useThemeContext } from "../../contexts/ThemeContext";
import {
  LetterIcon,
  LoginIcon,
  LockPasswordIcon,
  UserPlusIcon,
  KeyIcon,
  ShieldCheckIcon,
} from "@solar-icons/react/linear";
import { FaGithub } from "react-icons/fa";
import { useForm } from "react-hook-form";
import { useSelector } from "react-redux";
import { Link, useNavigate } from "react-router-dom";
import { useLogin } from "./utils/useLogin";
import { useSignup } from "./utils/useSignup";
import useChangePassword from "./utils/useChangePassword";

const AuthenticationContext = createContext();

//Make the context throw and error when used outside of the bound
function useAuthenticationContext() {
  const context = useContext(AuthenticationContext);

  if (!context) {
    throw new Error("You used authentication context out of the bound.");
  }
  return context;
}

//Utility class for changing the visiablity of form
function getFormVisibility(activeForm, formName) {
  return activeForm === formName
    ? "opacity-100 pointer-events-auto"
    : "opacity-0 pointer-events-none";
}

const baseClasses = {
  main: `
  relative
  flex flex-col
  items-center justify-center
  w-screen
  min-h-screen
  bg-cover bg-center bg-no-repeat
  before:absolute before:inset-0 
  `,

  div: `
  absolute
  inset-0
  transition-shadow
  pointer-events-none
  `,

  hoverLogoDiv: `
  transition-all
  relative
  z-10
  duration-500 ease-in-out
  `,

  overlayDiv: `
  absolute
  inset-0
  backdrop-blur-xs
  `,

  loginDiv: `
  transition-all
  `,

  textButtonButton: `
  self-start
  text-14px font-bold
  hover:underline
  cursor-pointer
  `,
};
//We decided to handle state with useReducer
const initialState = {
  isLogoHovered: false,
  activeForm: null,
};

function reducer(state, action) {
  switch (action.type) {
    case "logo/hoverStart":
      return { ...state, isLogoHovered: true };

    case "logo/hoverEnd":
      return { ...state, isLogoHovered: false };

    case "form/setActive":
      return { ...state, activeForm: action.payload };

    default:
      throw new Error("Unknown action type.");
  }
}

function AuthenticationLayout({ children, initialForm = null }) {
  const [{ isLogoHovered, activeForm }, dispatch] = useReducer(reducer, {
    ...initialState,
    activeForm: initialForm,
  });
  const { type } = useThemeContext();
  const { user } = useSelector((state) => state.authentication);

  const backgroundImageBaseOnCondition =
    type === "primary"
      ? `url(${lightModeBackground})`
      : `url(${darkModeBackground})`;

  function handleHideForm(e) {
    e.preventDefault();
    dispatch({ type: "form/setActive", payload: null });
  }

  function handleShowForm(formName) {
    dispatch({ type: "form/setActive", payload: formName });
  }

  return (
    <AuthenticationContext.Provider
      value={{
        isLogoHovered,
        activeForm,
        dispatch,
        handleHideForm,
        handleShowForm,
        type,
        user,
      }}
    >
      <main
        style={{ backgroundImage: backgroundImageBaseOnCondition }}
        className={`
          ${baseClasses.main}
          ${type === "primary" ? "before:bg-white/50" : "before:bg-black/80"}
        `}
      >
        {children}
      </main>
    </AuthenticationContext.Provider>
  );
}

//This one has the job to change the page border to accent
function FrameRing() {
  const { isLogoHovered } = useAuthenticationContext();
  return (
    <div
      className={`
        ${baseClasses.div}
        ${
        isLogoHovered
        ? "shadow-[inset_0_0_40px_8px_rgba(242,180,28,0.25)]"
        : "shadow-[inset_0_0_0px_0px_rgba(242,180,28,0)]"
        }
      `}
    />
  );
}

//This is the component of logo in the middle of page
function HoverLogo() {
  const { dispatch, activeForm, type } = useAuthenticationContext();
  return (
    <button
      className={`
        ${baseClasses.hoverLogoDiv}
        ${activeForm !== null ? "-translate-y-50 opacity-0 pointer-events-none" : "opacity-100"}
      `}
      onClick={() => dispatch({ type: "form/setActive", payload: "login" })}
      onMouseEnter={() => dispatch({ type: "logo/hoverStart" })}
      onMouseLeave={() => dispatch({ type: "logo/hoverEnd" })}
    >
      <Logo logoType={type} token="xll" />
    </button>
  );
}

//Logo in top of the form
function ClickAbleLogo() {
  const { handleHideForm } = useAuthenticationContext();
  return (
    <button type="button" onClick={(e) => handleHideForm(e)}>
      <FormContainer.Logo emoji="" />
    </button>
  );
}

//Overlay for background
function Overlay() {
  return <div className={baseClasses.overlayDiv} />;
}

//This is a local compnent for the texts that should change the form
function TextButton({ children, formType }) {
  const { handleShowForm } = useAuthenticationContext();
  return (
    <button
      type="button"
      onClick={() => handleShowForm(formType)}
      className={`
        text-primary-100
        dark:text-secondary-500
        ${baseClasses.textButtonButton}
      `}
    >
      {children}
    </button>
  );
}

//Login form
function Login() {
  const { activeForm } = useAuthenticationContext();
  const { register, handleSubmit, formState, reset } = useForm();

  const { errors } = formState;

  const { login: loginApi, isPending } = useLogin();

  function onSubmit(data) {
    if (!data) {
      return;
    }
    loginApi(data, {
      onSettled: () => {
        reset();
      },
    });
  }

  return (
    <div
      className={`
        ${baseClasses.loginDiv}
        ${getFormVisibility(activeForm, "login")}
      `}
    >
      <FormContainer
        isValid={formState.isValid}
        onSubmit={handleSubmit(onSubmit)}
        isTypeInverse
      >
        <FormContainer.Form>
          <ClickAbleLogo />
          <FormContainer.Title>Login</FormContainer.Title>
          <FormContainer.Description>
            You dont have an account?{"  "}
            <TextButton formType="signup">Signup</TextButton>
            {"  "}
            here
          </FormContainer.Description>
          <InputContainer hasError={Boolean(errors.email)} token="md">
            <InputContainer.InputTxt>Email :</InputContainer.InputTxt>
            <InputContainer.Input
              {...register("email", {
                required: "Email is required",
                pattern: {
                  value: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
                  message: "Please enter a valid email address",
                },
              })}
              disabled={isPending}
              placeholderText="Enter your email address"
            />
            <InputContainer.InputTxt>
              {errors.email?.message || ""}
            </InputContainer.InputTxt>
          </InputContainer>
          <InputContainer hasError={Boolean(errors.password)} token="md">
            <InputContainer.InputTxt>Password :</InputContainer.InputTxt>
            <InputContainer.Input
              {...register("password", {
                required: "Password is required",
                minLength: {
                  value: 8,
                  message: "Password must be at least 8 characters",
                },
                pattern: {
                  value: /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d).+$/,
                  message:
                    "Password must contain uppercase, lowercase, and a number",
                },
              })}
              disabled={isPending}
              type="password"
              LeftIcon={LockPasswordIcon}
              placeholderText="*******"
            />
            <InputContainer.InputTxt>
              {errors.password?.message || ""}
            </InputContainer.InputTxt>
          </InputContainer>

          <TextButton formType="forgotPassword">
            <p
              className="
                ml-2.5
              "
            >
              Forgot password?
            </p>
          </TextButton>

          <FormContainer.Footer>
            <FormContainer.Button disabled={isPending} htmlType="submit">
              {isPending ? (
                <MiniLoading />
              ) : (
                <>
                  Submit
                  <LoginIcon size={18} />
                </>
              )}
            </FormContainer.Button>
            <Link to="/comming-soong">
              <FormContainer.Button disabled={isPending}>
                Login with github
                <FaGithub size={18} />
              </FormContainer.Button>
            </Link>
          </FormContainer.Footer>
        </FormContainer.Form>
      </FormContainer>
    </div>
  );
}

//Signup form
function SignUp() {
  const { activeForm } = useAuthenticationContext();

  const { register, handleSubmit, formState, getValues, reset } = useForm();

  const { errors } = formState;

  const { signup, isPending } = useSignup();

  function onSubmit(data) {
    if (!data) {
      return;
    }
    signup(
      { email: data.email, password: data.password },
      {
        onSettled: () => {
          reset();
        },
      },
    );
  }
  return (
    <div
      className={`
        ${baseClasses.loginDiv}
        ${getFormVisibility(activeForm, "signup")}
      `}
    >
      <FormContainer
        isValid={formState.isValid}
        onSubmit={handleSubmit(onSubmit)}
        isTypeInverse
      >
        <FormContainer.Form>
          <ClickAbleLogo />
          <FormContainer.Title>Sign up</FormContainer.Title>
          <FormContainer.Description>
            You have an account? <TextButton formType="login">Login</TextButton>{" "}
            here
          </FormContainer.Description>
          <InputContainer hasError={Boolean(errors.email)} token="md">
            <InputContainer.InputTxt>Gmail :</InputContainer.InputTxt>
            <InputContainer.Input
              {...register("email", {
                required: "Email is required",
                pattern: {
                  value: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
                  message: "Please enter a valid email address",
                },
              })}
              disabled={isPending}
              placeholderText="Enter your email address"
            />
            <InputContainer.InputTxt>
              {errors.email?.message || ""}
            </InputContainer.InputTxt>
          </InputContainer>

          <InputContainer hasError={Boolean(errors.password)} token="md">
            <InputContainer.InputTxt>Password :</InputContainer.InputTxt>
            <InputContainer.Input
              {...register("password", {
                required: "Password is required",
                minLength: {
                  value: 8,
                  message: "Password must be at least 8 characters",
                },
                pattern: {
                  value: /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d).+$/,
                  message:
                    "Password must contain uppercase, lowercase, and a number",
                },
              })}
              disabled={isPending}
              type="password"
              LeftIcon={LockPasswordIcon}
              placeholderText="*******"
            />
            <InputContainer.InputTxt>
              {errors.password?.message || ""}
            </InputContainer.InputTxt>
          </InputContainer>
          <InputContainer hasError={Boolean(errors.password2)} token="md">
            <InputContainer.InputTxt>
              Confirm password :
            </InputContainer.InputTxt>

            <InputContainer.Input
              {...register("password2", {
                required: "Please confirm your password",
                validate: (value) =>
                  value === getValues("password") || "Passwords do not match",
              })}
              disabled={isPending}
              type="password"
              LeftIcon={LockPasswordIcon}
              placeholderText="*******"
            />
            <InputContainer.InputTxt>
              {errors.password2?.message || ""}
            </InputContainer.InputTxt>
          </InputContainer>

          <FormContainer.Footer>
            <FormContainer.Button disabled={isPending} htmlType="submit">
              {isPending ? (
                <MiniLoading />
              ) : (
                <>
                  Join now
                  <UserPlusIcon size={18} />
                </>
              )}
            </FormContainer.Button>
            <Link to="/comming-soong">
              <FormContainer.Button disabled={isPending}>
                Signup with github
                <FaGithub size={18} />
              </FormContainer.Button>
            </Link>
          </FormContainer.Footer>
        </FormContainer.Form>
      </FormContainer>
    </div>
  );
}

//Change pass form
function ChangePassword() {
  const navigate = useNavigate();

  const { activeForm } = useAuthenticationContext();

  const {
    register,
    handleSubmit,
    formState: { errors },
    getValues,
  } = useForm({
    mode: "onChange",
  });

  const { mutate: changePasswordFunction, isPending } = useChangePassword();

  function onSubmit(data) {
    if (!data) {
      return;
    }
    changePasswordFunction(
      {
        old_password: data.old_password,
        password1: data.new_password,
        password2: data.confirm_password,
      },
      {
        onSuccess: () => {
          navigate(-1);
        },
      },
    );
  }

  return (
    <div
      className={`
        ${baseClasses.loginDiv}
        ${getFormVisibility(activeForm, "change-password")}
      `}
    >
      <FormContainer
        isValid={Object.keys(errors).length === 0}
        onSubmit={handleSubmit(onSubmit)}
        isTypeInverse
      >
        <FormContainer.Form>
          <ClickAbleLogo />

          <FormContainer.Title>Change password</FormContainer.Title>

          <FormContainer.Description>
            Update your password to keep your account secure.
          </FormContainer.Description>

          {/* Old Password */}
          <InputContainer hasError={Boolean(errors.old_password)} token="md">
            <InputContainer.InputTxt>Current password:</InputContainer.InputTxt>

            <InputContainer.Input
              {...register("old_password", {
                required: "Current password is required",
              })}
              disabled={isPending}
              type="password"
              LeftIcon={LockPasswordIcon}
              placeholderText="Current password"
            />

            <InputContainer.InputTxt>
              {errors.old_password?.message || ""}
            </InputContainer.InputTxt>
          </InputContainer>

          {/* New Password */}
          <InputContainer hasError={Boolean(errors.new_password)} token="md">
            <InputContainer.InputTxt>New password:</InputContainer.InputTxt>

            <InputContainer.Input
              {...register("new_password", {
                required: "New password is required",
                minLength: {
                  value: 8,
                  message: "Password must be at least 8 characters",
                },
                pattern: {
                  value: /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d).+$/,
                  message:
                    "Password must contain uppercase, lowercase, and a number",
                },
              })}
              disabled={isPending}
              type="password"
              LeftIcon={KeyIcon}
              placeholderText="New password"
            />

            <InputContainer.InputTxt>
              {errors.new_password?.message || ""}
            </InputContainer.InputTxt>
          </InputContainer>

          {/* Confirm Password */}
          <InputContainer
            hasError={Boolean(errors.confirm_password)}
            token="md"
          >
            <InputContainer.InputTxt>
              Confirm new password:
            </InputContainer.InputTxt>

            <InputContainer.Input
              {...register("confirm_password", {
                required: "Please confirm your new password",
                validate: (value) =>
                  value === getValues("new_password") ||
                  "Passwords do not match",
              })}
              disabled={isPending}
              type="password"
              LeftIcon={ShieldCheckIcon}
              placeholderText="Confirm new password"
            />

            <InputContainer.InputTxt>
              {errors.confirm_password?.message || ""}
            </InputContainer.InputTxt>
          </InputContainer>

          <FormContainer.Footer>
            <FormContainer.Button disabled={isPending} htmlType="submit">
              {isPending ? (
                <MiniLoading />
              ) : (
                <>
                  Change password
                  <LockPasswordIcon size={18} />
                </>
              )}
            </FormContainer.Button>

            <Link to="/app/settings">
              <FormContainer.Button disabled={isPending}>
                Cancel
              </FormContainer.Button>
            </Link>
          </FormContainer.Footer>
        </FormContainer.Form>
      </FormContainer>
    </div>
  );
}

//Forgot pass form
function ForgotPassword() {
  const { activeForm, handleShowForm } = useAuthenticationContext();
  const navigate = useNavigate();

  function handleSendMail() {
    navigate("comming-soong");
  }

  return (
    <div
      className={`
        ${baseClasses.loginDiv}
        ${getFormVisibility(activeForm, "forgotPassword")}
      `}
    >
      <FormContainer isTypeInverse>
        <FormContainer.Form>
          <ClickAbleLogo />
          <FormContainer.Title>Forgot your password?</FormContainer.Title>
          <FormContainer.Description>
            Enter your email address and send you a link to reset your password.
          </FormContainer.Description>
          <InputContainer token="md">
            <InputContainer.InputTxt>Gmail :</InputContainer.InputTxt>
            <InputContainer.Input
              LeftIcon={LetterIcon}
              placeholderText="Enter your email address"
            ></InputContainer.Input>
          </InputContainer>

          <FormContainer.Footer>
            <FormContainer.Button onClick={handleSendMail} htmlType="submit">
              Send Reset Link
              <LetterIcon size={18} />
            </FormContainer.Button>
            <FormContainer.Button
              htmlType="button"
              onClick={(e) => {
                e.preventDefault();
                handleShowForm("login");
              }}
            >
              Remember your password? Login
              <LoginIcon size={18} />
            </FormContainer.Button>
          </FormContainer.Footer>
        </FormContainer.Form>
      </FormContainer>
    </div>
  );
}

AuthenticationLayout.FrameRing = FrameRing;
AuthenticationLayout.HoverLogo = HoverLogo;
AuthenticationLayout.Overlay = Overlay;

AuthenticationLayout.Login = Login;
AuthenticationLayout.SignUp = SignUp;
AuthenticationLayout.ForgotPassword = ForgotPassword;
AuthenticationLayout.ChangePassword = ChangePassword;

export default AuthenticationLayout;
