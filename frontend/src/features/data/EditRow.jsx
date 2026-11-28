import AddEditRowModal from "./AddEditRowModal";
import FormContainer from "../../ui/organs/FormContainer";
import IconDoutone from "../../ui/atoms/IconDoutone";

import { Pen2Icon } from "@solar-icons/react/line-duotone";
import { useThemeContext } from "../../contexts/ThemeContext";

function EditRow({ id }) {
  const { type } = useThemeContext();
  return (
    <AddEditRowModal id={id}>
      <FormContainer.OpenButton opens="addEditRow">
        <button type="button" aria-label="Edit">
          <IconDoutone Icon={Pen2Icon} size={16} type={type} />
        </button>
      </FormContainer.OpenButton>
    </AddEditRowModal>
  );
}

export default EditRow;
