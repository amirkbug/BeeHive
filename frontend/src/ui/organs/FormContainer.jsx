import Line from "../atoms/Line";
import LogoComponent from "../atoms/Logo";
import ButtonComponent from "../molecules/Button";

import { useOutsideClick } from "../../hooks/useOutsideClick";
import { cloneElement, createContext, useContext, useState } from "react";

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

//Objects for diffrent variations
const types = {
  primary: {
    txtColor: "text-primary-100",
    bgColor: "bg-secondary-500",
    articleClasses: "bg-secondary-500 text-primary-100",
    lineColor: "bg-primary-300",
  },
  secondary: {
    txtColor: "text-secondary-500",
    bgColor: "bg-primary-100",
    articleClasses: "bg-primary-100 text-secondary-500",
    lineColor: "bg-secondary-300",
  },
};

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
  type = "primary",
  onSubmit,
  isValid,
}) {
  //Error boundry
  const selectedType = Object.hasOwn(types, type) ? type : "primary";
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
        selectedType,
        selectedSize,
        selectedShadowForm,
        close,
        open,
        openName,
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
  const { selectedType, openName, close, handleSubmit } = useFormContext();
  //States and variables
  const isOpen = name === openName;
  const ref = useOutsideClick(close);
  //Component itself
  return (
    <form
      onSubmit={handleSubmit}
      ref={ref}
      className={`
        ${baseClasses.articleBaseClasses}
        ${
        isOpen
        ? "opacity-100 pointer-events-auto"
        : "opacity-0 pointer-events-none"
        }
        ${types[selectedType].articleClasses}
      `}
    >
      {children}
    </form>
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
  const { selectedSize, selectedShadowForm, selectedType, handleSubmit } =
    useFormContext();

  return (
    <main
      className={`
        ${baseClasses.mainBaseClasses}
        ${selectedSize}
        ${selectedShadowForm}
        ${types[selectedType].bgColor}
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
  const { openName, close, selectedType } = useFormContext();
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
        ${types[selectedType].articleClasses}
        ${selectedShadowMessageModal}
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
  const { selectedType } = useFormContext();

  return (
    <span className={logoBaseClasses.span}>
      {emoji ? (
        <span className={logoBaseClasses.secondSpan}>{emoji}</span>
      ) : (
        <LogoComponent
          token="xll"
          type={selectedType === "primary" ? "secondary" : "primary"}
          logoType={selectedType}
        />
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
  const { selectedType } = useFormContext();

  return (
    <h1
      className={`
        ${titleBaseClasses.h1}
        ${types[selectedType].txtColor}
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
  const { selectedType } = useFormContext();
  return (
    <p
      className={`
        ${descriptionBaseClasses.p}
        ${types[selectedType].txtColor}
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
  const { selectedType } = useFormContext();

  return (
    <ButtonComponent
      {...props}
      type={type ? `${selectedType}_${type}` : selectedType}
    >
      {children}
    </ButtonComponent>
  );
}

//We could have this in a seperate component but here we can have animations with it
function Overlay() {
  const { openName } = useFormContext();

  const isOpen = openName !== null;

  return (
    <div
      className={`
        ${baseClasses.overlayBaseClasses}
        ${
        isOpen
        ? "opacity-100 pointer-events-auto"
        : "opacity-0 pointer-events-none"
        }
      `}
    />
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
  const { selectedType } = useFormContext();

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
          className={headerBaseClasses.line}
          orientation="vertical"
          color={types[selectedType].lineColor}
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
