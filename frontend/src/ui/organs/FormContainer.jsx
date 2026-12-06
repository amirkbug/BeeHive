import Line from "../atoms/Line";
import LogoComponent from "../atoms/Logo";
import ButtonComponent from "../molecules/Button";

import { useOutsideClick } from "../../hooks/useOutsideClick";
import { cloneElement, createContext, useContext, useState } from "react";
import { createPortal } from "react-dom";
import { AnimatePresence, motion } from "motion/react";
import { fadeMotion } from "../../utils/motionPresets";
import { useThemeContext } from "../../contexts/ThemeContext";

//1)Create context
const FormContext = createContext();

//Make the context throw and error when used outside of the bound
function useFormContext() {
  const context = useContext(FormContext);

  if (!context) {
    throw new Error("You used form context out of the bound.");
  }
  return context;
}

const sizes = {
  md: "w-143.25 h-103.75 p-12",
  lg: "w-143.25 h-139 px-12 py-8",
};

const baseClasses = {
  articleBaseClasses: `
  inset-ring-accent-100 inset-ring-1
  flex flex-col
  justify-start
  max-h-126 min-w-lg
  overflow-y-auto
  gap-5
  p-5
  rounded-lg
  transition-all 
  z-30
  fixed left-1/2 top-1/2
  -translate-x-1/2 -translate-y-1/2
`,
  mainBaseClasses: `
    flex flex-col
    items-center justify-center
    rounded-2xl
    fixed left-1/2 top-1/2
    -translate-x-1/2 -translate-y-1/2
`,
  overlayBaseClasses: `
  fixed
  inset-0
  z-20
  bg-black/25
  backdrop-blur-xs
  transition-all`,

  footer: `
  flex flex-row
  items-center justify-between
  w-full
  px-2
  `,

  bottomScrollHint: `
  absolute
  bottom-0 left-0
  z-10
  flex items-end justify-center
  w-full h-20
  pb-3
  pointer-events-none
`,
};

const formShadows = {
  regular: "shadow-400-BoxShadowM",
  destructive: "shadow-200-destructure-BoxShadowM",
  success: "shadow-200-success-BoxShadowM",
};

//This is a hub for form component and modal component
function FormContainer({
  children,
  shadow = "regular",
  size = "lg",
  onSubmit,
  isTypeInverse = false,
  isValid,
}) {
  //Error boundry
  const selectedSize = sizes[size] ?? sizes.lg;
  const selectedShadowForm = formShadows[shadow] ?? formShadows.regular;

  //States and handle functions
  const [openName, setOpenName] = useState(null);
  const open = setOpenName;

  const close = () => {
    setOpenName(null);
  };

  function handleSubmit(e) {
    e.preventDefault();
    onSubmit();
    if (isValid) {
      close();
    }
  }

  //Component itself
  return (
    <FormContext.Provider
      value={{
        selectedSize,
        selectedShadowForm,
        close,
        open,
        openName,
        isTypeInverse,
        handleSubmit,
      }}
    >
      {children}
    </FormContext.Provider>
  );
}

//Window that had the main content
function Window({ children, name }) {
  //Use context values
  const { openName, isTypeInverse, close, handleSubmit } = useFormContext();
  //States and variables
  const isOpen = name === openName;
  const ref = useOutsideClick(close);
  //Component itself
  return createPortal(
    <AnimatePresence>
      {isOpen && (
        <motion.form
          onSubmit={handleSubmit}
          ref={ref}
          className={`
            ${baseClasses.articleBaseClasses}
            ${isTypeInverse ? "bg-secondary-500 text-primary-100 dark:bg-primary-100 dark:text-secondary-500" : "dark:bg-secondary-500 dark:text-primary-100 bg-primary-100 text-secondary-500"}
          `}
          {...fadeMotion}
        >
          {children}
        </motion.form>
      )}
    </AnimatePresence>,

    document.body,
  );
}

const formBaseClasses = {
  form: `
  flex flex-col
  justify-between
  w-full h-full
  `,
};

//Form component responsible for showing the form
function Form({ children }) {
  const { selectedSize, isTypeInverse, selectedShadowForm, handleSubmit } =
    useFormContext();

  return (
    <main
      className={`
        ${isTypeInverse ? "bg-secondary-500 dark:bg-primary-100" : "dark:bg-secondary-500 bg-primary-100"}
        ${baseClasses.mainBaseClasses}
        ${selectedSize}
        ${selectedShadowForm}
      `}
    >
      <form
        className={`
          ${formBaseClasses.form}
        `}
        onSubmit={handleSubmit}
      >
        {children}
      </form>
    </main>
  );
}

const baseMessageWindowClasses = {
  article: `
  flex flex-col
  items-center justify-between text-center
  rounded-lg
  transition-all 
  z-30
  fixed left-1/2 top-1/2
  -translate-x-1/2 -translate-y-1/2
  p-12
  min-h-100.75
  max-w-133.25
  `,
};

const messageModalShadows = {
  regular: "shadow-300-BoxShadowM",
  destructive: "shadow-destructive-WindowShadow",
  success: "shadow-success-WindowShadow",
};

function MessageWindow({ children, shadow = "regular", name }) {
  //Use context values
  const { openName, close, isTypeInverse } = useFormContext();
  const selectedShadowMessageModal =
    messageModalShadows[shadow] ?? formShadows.regular;
  //States and variables
  const isOpen = name === openName;
  const ref = useOutsideClick(close);
  return (
    <form
      ref={ref}
      className={`
        ${baseMessageWindowClasses.article}
        ${selectedShadowMessageModal}
        ${isTypeInverse ? "bg-secondary-500 text-primary-100 dark:bg-primary-100 dark:text-secondary-500" : "dark:bg-secondary-500 dark:text-primary-100 bg-primary-100 text-secondary-500"}
        ${
        isOpen
        ? "opacity-100 pointer-events-auto"
        : "opacity-0 pointer-events-none"
        }
      `}
    >
      {children}
    </form>
  );
}

const logoBaseClasses = {
  span: `
  flex flex-col
  items-center justify-center
  `,

  secondSpan: `
  text-8xl
  `,
};

//Logo component responsible for the logo
function Logo({ emoji = "☀️" }) {
  const { type } = useThemeContext();

  return (
    <span className={logoBaseClasses.span}>
      {emoji ? (
        <span className={logoBaseClasses.secondSpan}>{emoji}</span>
      ) : (
        <LogoComponent isInverseType token="xll" logoType={type} />
      )}
    </span>
  );
}

const titleBaseClasses = {
  h1: `
  text-28px font-bold
  `,
};

//Title component shows the title of the form
function Title({ children }) {
  const { isTypeInverse } = useFormContext();

  return (
    <h1
      className={`
        ${titleBaseClasses.h1}
        ${isTypeInverse ? "text-primary-100 dark:text-secondary-500" : "dark:text-primary-100 text-secondary-500"}
      `}
    >
      {children}
    </h1>
  );
}

const descriptionBaseClasses = {
  p: `
  text-14px
  `,
};

//Description for more information about the form
function Description({ children }) {
  const { isTypeInverse } = useFormContext();
  return (
    <p
      className={`
        ${descriptionBaseClasses.p}
        ${isTypeInverse ? "text-primary-100 dark:text-secondary-500" : "dark:text-primary-100 text-secondary-500"}
      `}
    >
      {children}
    </p>
  );
}

//Button container for submit buttons
function Footer({ children }) {
  return (
    <footer
      className={`
        ${baseClasses.footer}
      `}
    >
      {children}
    </footer>
  );
}

//Button component talk for himself
function Button({ children, type, ...props }) {
  return (
    <ButtonComponent type={type} {...props}>
      {children}
    </ButtonComponent>
  );
}

//We could have this in a seperate component but here we can have animations with it
function Overlay() {
  const { openName } = useFormContext();

  const isOpen = openName !== null;

  return createPortal(
    <AnimatePresence>
      {isOpen && (
        <motion.div
          className={`
            ${baseClasses.overlayBaseClasses}
          `}
          {...fadeMotion}
        />
      )}
    </AnimatePresence>,
    document.body,
  );
}

//We needed to clone the button so we could add open fn to it
function OpenButton({ children, opens: openWindowName, onOpen = () => {} }) {
  const { open } = useFormContext();

  function handleOpen() {
    open(openWindowName);
    onOpen();
  }

  return cloneElement(children, { onClick: handleOpen });
}

//We needed to clone the button so we could add close fn to it
function CloseButton({ children }) {
  const { close } = useFormContext();

  const onClick = children.props.onClick;

  return cloneElement(children, {
    onClick: (event) => {
      onClick?.(event);
      close();
    },
  });
}

const headerBaseClasses = {
  header: `
  flex flex-col
  items-start justify-center
  w-full
  gap-1
`,

  headerH2: `
  w-full
  text-20px font-semibold
`,

  line: `
  opacity-50
  `,

  p: `
  text-14px font-light
  `,
};

//Header of modal
function Header({
  title = "Add New Data Source",
  description = "Connect a data source to BeeHive to import and sync your data automatically.",
  isInMessageModal = false,
}) {
  const { isTypeInverse } = useFormContext();

  return (
    <header
      className={`
        ${headerBaseClasses.header}
        ${isInMessageModal ? "gap-7" : "gap-1"}
      `}
    >
      <h2 className={headerBaseClasses.headerH2}>{title}</h2>
      {!isInMessageModal && (
        <Line
          className={`
            ${headerBaseClasses.line}
            ${isTypeInverse ? "bg-secondary-300 dark:bg-primary-300" : "dark:bg-secondary-300 bg-primary-300"}
          `}
          orientation="vertical"
        />
      )}
      <p className={headerBaseClasses.p}>{description}</p>
    </header>
  );
}

//Connecting the components with the names
//Diffrent types
FormContainer.Form = Form;
FormContainer.Window = Window;
FormContainer.MessageWindow = MessageWindow;
//Header Component
FormContainer.Header = Header;
//Contents
FormContainer.Logo = Logo;
FormContainer.Overlay = Overlay;
FormContainer.Title = Title;
FormContainer.Description = Description;
//Footer that has the buttons in it
FormContainer.Footer = Footer;
//Diffrent types of buttons
FormContainer.Button = Button;
FormContainer.OpenButton = OpenButton;
FormContainer.CloseButton = CloseButton;

export default FormContainer;
