import AddEditRowModal from "./AddEditRowModal";
import FormContainer from "../../ui/organs/FormContainer";
import Button from "../../ui/molecules/Button";
import IconDoutone from "../../ui/atoms/IconDoutone";

import { AddCircleIcon } from "@solar-icons/react/line-duotone";
import { useThemeContext } from "../../contexts/ThemeContext";

const baseClasses = {
  div: `
  flex flex-1
  items-center
  pr-10
  `,
};

function AddRow() {
  return (
    <AddEditRowModal>
      <FormContainer.OpenButton opens="addEditRow">
        <div className={baseClasses.div}>
          <Button>
            Add row
            <IconDoutone size={20} Icon={AddCircleIcon} />
          </Button>
        </div>
      </FormContainer.OpenButton>
    </AddEditRowModal>
  );
}

export default AddRow;
