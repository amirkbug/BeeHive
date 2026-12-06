import Button from "../../../ui/molecules/Button";
import IconDoutone from "../../../ui/atoms/IconDoutone";

import {
  CheckReadIcon,
  CloseCircleIcon,
} from "@solar-icons/react/line-duotone";

const baseClasses = {
  section: `
  flex flex-row justify-start
  w-full
  gap-2
  `,
};

function FormButtons({ reset }) {
  function handleResetForm() {
    reset();
  }
  return (
    <section className={baseClasses.section}>
      <Button isTypeInverse htmlType="submit">
        Save Changes
        <IconDoutone size={18} Icon={CheckReadIcon} isTypeInverse />
      </Button>

      <Button onClick={handleResetForm} htmlType="button" isTypeInverse>
        Cancel
        <IconDoutone size={18} Icon={CloseCircleIcon} isTypeInverse />
      </Button>
    </section>
  );
}

export default FormButtons;
