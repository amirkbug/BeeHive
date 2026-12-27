import DropDown from "./DropDown";
import Button from "./Button";
import AnimatedIcon from "../atoms/AnimatedIcon";

//Diffrent values for diffrent types
const tokens = {
  sm: "text-12px",
  md: "text-14px",
  lg: "text-16px",
};

//Temp object for dropdown list
const tempOptions = [
  { value: "every_15_minutes", label: "⏱️ Every 15 Minutes" },
  { value: "every_hour", label: "🕐 Every Hour" },
  { value: "every_6_hours", label: "🕕 Every 6 Hours" },
  { value: "every_day", label: "📅 Every Day" },
];

const baseClasses = {
  div: `
  flex flex-row
  items-center justify-between
  w-full
  px-2
  `,

  p: `
  dark:text-primary-100
  text-secondary-500
  `,

  button: `
  disabled:ring-1 
  disabled:ring-accent-100
  `,
};

//Component itself
function DropDownWithExplanation({
  explanation = "Select the data field used to calculate this KPI.",
  dropDownName = "Sync Frequency",
  options = tempOptions,
  token = "md",
  value,
  onChange,
  mutateIsPending,
}) {
  //For making the dropdown name usable
  const normalizedName = dropDownName.trim().toLowerCase().replace(/\s+/g, "_");

  //Error boundry
  const selectedToken = tokens[token] ?? tokens.md;

  return (
    <div className={baseClasses.div}>
      <p
        className={`
          ${baseClasses.p}
          ${selectedToken}
        `}
      >
        {explanation}
      </p>
      <DropDown optionValue={value} setOptionValue={onChange}>
        <DropDown.DropDownButton opens={normalizedName}>
          <Button
            disabled={mutateIsPending}
            isTypeInverse
            className={baseClasses.button}
          >
            {dropDownName}
            <AnimatedIcon position="right" token={token} />
          </Button>
        </DropDown.DropDownButton>
        <DropDown.DropDownUl name={normalizedName}>
          {options.map((option) => (
            <DropDown.DropDownLi key={option.value} value={option.value}>
              {option.label}
            </DropDown.DropDownLi>
          ))}
        </DropDown.DropDownUl>
      </DropDown>
    </div>
  );
}

export default DropDownWithExplanation;
