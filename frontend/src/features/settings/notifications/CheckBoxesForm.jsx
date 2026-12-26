import IconDoutone from "../../../ui/atoms/IconDoutone";
import CheckBox from "../../../ui/atoms/CheckBox";

import { LetterIcon } from "@solar-icons/react/line-duotone";
import { usePatchNotifications } from "./utils/usePatchNotifications";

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

function CheckBoxesForm({
  title = "Email Notifications",
  Icon = LetterIcon,
  options = [],
}) {
  const { mutate, isPending } = usePatchNotifications();

  function handleNotificationChange(key, checked) {
    mutate({
      [key]: checked,
    });
  }

  return (
    <form className={baseClasses.form} onSubmit={(e) => e.preventDefault()}>
      <div className={baseClasses.div}>
        <h1>{title}</h1>

        <span>
          <IconDoutone size={24} Icon={Icon} />
        </span>
      </div>

      {options.map((option) => (
        <div key={option.key} className={baseClasses.secondDiv}>
          <h3>{option.name}</h3>

          <CheckBox
            type=""
            token="md"
            checked={Boolean(option.enabled)}
            disabled={isPending}
            onChange={(checked) =>
              handleNotificationChange(option.key, checked)
            }
          />
        </div>
      ))}
    </form>
  );
}

export default CheckBoxesForm;
