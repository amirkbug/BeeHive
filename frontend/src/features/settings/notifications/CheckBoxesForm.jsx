import IconDoutone from "../../../ui/atoms/IconDoutone";
import CheckBox from "../../../ui/atoms/CheckBox";

import { LetterIcon } from "@solar-icons/react/line-duotone";

const notificationSettingsTemp = [
  {
    id: 1,
    name: "Receive email notifications",
    enabled: true,
  },
  {
    id: 2,
    name: "Weekly summary report",
    enabled: false,
  },
  {
    id: 3,
    name: "Monthly analytics report",
    enabled: true,
  },
  {
    id: 4,
    name: "Product updates",
    enabled: false,
  },
  {
    id: 5,
    name: "Security alerts",
    enabled: true,
  },
];

const baseClasses = {
  form: `
    flex flex-col
    gap-4
    `,

  div: `
    flex flex-row
    justify-between
    w-full
    gap-2
    pb-2
    text-20px font-semibold
    border-b 
    felx

    border-secondary-500/10
    dark:border-primary-100/10

    text-secondary-500
    dark:text-primary-100
    `,

  secondDiv: `
    flex flex-row
    justify-between
    w-full h-fit
    text-14px font-normal

    text-secondary-500
    dark:text-primary-100
    `,
};

function SwitchButtonsForm({
  title = "Email Notifications",
  Icon = LetterIcon,
  options = notificationSettingsTemp,
}) {
  return (
    <form className={baseClasses.form}>
      <div className={baseClasses.div}>
        <h1>{title}</h1>
        <span>
          <IconDoutone size={24} Icon={Icon} />
        </span>
      </div>

      {options.map((option) => (
        <div key={option.id} className={baseClasses.secondDiv}>
          <h3>{option.name}</h3>
          <CheckBox type="" token="md" />
        </div>
      ))}
    </form>
  );
}

export default SwitchButtonsForm;
