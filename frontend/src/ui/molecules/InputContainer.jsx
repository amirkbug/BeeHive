import { LetterIcon, EyeIcon, EyeClosedIcon } from "@solar-icons/react/linear";
import { createContext, useContext, useState } from "react";

//1)Create context
const InputContext = createContext();

//Make the context throw and error when used outside of the bound
function useFormContext() {
  const context = useContext(InputContext);

  if (!context) {
    throw new Error("You used form context out of the bound.");
  }
  return context;
}

//Object for diffrent variations
const types = {
  secondary: {
    containerClasses: `
    text-primary-100
    bg-secondary-500
  `,
    inputClasses: `
    text-primary-100
    placeholder:text-primary-100-alpha-60
    `,
    inputTxtClasses: `
    text-secondary-500
    `,
  },
  primary: {
    containerClasses: `
    text-secondary-500
    bg-primary-100
  `,
    inputClasses: `
    text-secondary-500
    placeholder:text-secondary-100-alpha-60
    `,
    inputTxtClasses: `
    text-primary-100
    `,
  },
};

const tokens = {
  sm: {
    iconSize: 16,
    inputHeight: "h-9",
    textSize: "text-12px",
  },
  md: {
    iconSize: 18,
    inputHeight: "h-10",
    textSize: "text-14px",
  },
  lg: {
    iconSize: 20,
    inputHeight: "h-11",
    textSize: "text-16px",
  },
};

//Base classes
const base = {
  div: `
  flex flex-col
  w-full
  gap-2
  px-2
  `,

  containerClassesBase: `
  inset-ring-0
  flex flex-row
  items-center justify-between
  w-full min-w-0
  px-4 py-2
  rounded-lg
  transition-all
  has-focus:inset-ring-1 has-focus:inset-ring-accent-100
  hover:shadow-300-BoxShadowM
  `,
  inputClassesBase: `
  font-normal
  bg-transparent
  outline-none
  appearance-none
  flex-1
  min-w-0
  w-full
`,
  iconsDivClasses: `
  flex flex-row
  items-center
  gap-2
  font-light
  `,
  inputTxtbase: `
  flex flex-row
  items-center justify-start
  gap-2
`,
};

//Main Component
function InputContainer({
  type = "primary",
  token = "md",
  children,
  inputId = "test",
  hasError = false,
}) {
  //Error boundry
  const selectedType = Object.hasOwn(types, type) ? type : "primary";
  const selectedToken = Object.hasOwn(tokens, token) ? token : "md";

  return (
    <InputContext.Provider
      value={{ selectedToken, selectedType, tokens, hasError, types, inputId }}
    >
      <div className={base.div}>{children}</div>
    </InputContext.Provider>
  );
}

//Component for input
function Input({
  placeholderText = "",
  LeftIcon = LetterIcon,
  classNameMainContainer = "",
  children,
  type = "text",
  ...inputProps
}) {
  //Use context
  const { tokens, selectedToken, selectedType, inputId, hasError } =
    useFormContext();

  const [showPassword, setShowPassword] = useState(false);

  const isPassword = type === "password";
  const inputType = isPassword && showPassword ? "text" : type;
  return (
    <div
      className={`
        ${base.containerClassesBase}
        ${tokens[selectedToken].inputHeight}
        ${types[selectedType].containerClasses}
        ${classNameMainContainer}
        ${hasError ? "inset-ring-1 inset-ring-destructive-500 hover:shadow-300-destructure-BoxShadowM has-focus:inset-ring-1 has-focus:inset-ring-destructive-500" : ""}
      `}
    >
      <div
        className={`
          w-full
          ${base.iconsDivClasses}
        `}
      >
        {LeftIcon && (
          <LeftIcon
            secondaryOpacity={1}
            secondaryColor="var(--color-accent-100)"
            size={tokens[selectedToken].iconSize}
          />
        )}
        <input
          id={inputId}
          type={inputType}
          placeholder={placeholderText}
          className={`
            ${base.inputClassesBase}
            ${types[selectedType].inputClasses}
            ${tokens[selectedToken].textSize}
          `}
          {...inputProps}
          autoComplete="off"
        />
      </div>
      {children}
      {isPassword && (
        <button
          type="button"
          onClick={() => setShowPassword((prev) => !prev)}
          onMouseDown={(e) => e.preventDefault()}
          className="
            flex
            items-center justify-center
            cursor-pointer
          "
        >
          {showPassword ? <EyeIcon size={18} /> : <EyeClosedIcon size={18} />}
        </button>
      )}
    </div>
  );
}

//Right content in input component
function InputRightContent({ children }) {
  const { tokens, selectedToken } = useFormContext();

  return (
    <div
      className={`
        ${base.iconsDivClasses}
        ${tokens[selectedToken].textSize}
      `}
    >
      {children}
    </div>
  );
}

//Txtx above the input
function InputTxt({ isCaption = false, children, classNameOnError = "" }) {
  const { selectedToken, selectedType, inputId, hasError } = useFormContext();

  const Tag = isCaption ? "span" : "label";

  const tagProps = isCaption ? {} : { htmlFor: inputId };

  return (
    <Tag
      className={`
        ${base.inputTxtbase}
        ${tokens[selectedToken].textSize}
        ${types[selectedType].inputTxtClasses}
        ${hasError ? classNameOnError : ""}
      `}
      {...tagProps}
    >
      {children}
    </Tag>
  );
}

//Connecting the components with the names
InputContainer.Input = Input;
InputContainer.InputRightContent = InputRightContent;
InputContainer.InputTxt = InputTxt;

export default InputContainer;
