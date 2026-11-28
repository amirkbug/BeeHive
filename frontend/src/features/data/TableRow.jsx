import Table from "../../ui/organs/Table";
import FormContainer from "../../ui/organs/FormContainer";
import IconDoutone from "../../ui/atoms/IconDoutone";
import ConfirmDeleteModal from "./ConfirmDeleteModal";

import { TrashBinTrashIcon } from "@solar-icons/react/line-duotone";
import { useThemeContext } from "../../contexts/ThemeContext";
import { calculateRowShadowClasses } from "../../utils/dataHelpers";

import EditRow from "./EditRow";

const baseClasses = {
  tr: `
  grid grid-cols-7
  items-center justify-center
  rounded-lg
  text-secondary-500 text-12px
  bg-secondary-100
  transition-shadow
  mx-1
  `,
};

function TableRow({ row }) {
  const { type } = useThemeContext();
  const rowShadowClasses = calculateRowShadowClasses(row);

  return (
    <tr
      key={row.id}
      className={`
        ${baseClasses.tr}
        ${rowShadowClasses}
        ${type === "primary" ? "bg-priamry" : "bg-secondary-500"}
      `}
    >
      <Table.TableCell item={row}>
        <FormContainer shadow="destructive">
          <FormContainer.Overlay />
          <FormContainer.OpenButton opens="deleteData">
            <button type="button" aria-label="Delete">
              <IconDoutone Icon={TrashBinTrashIcon} size={16} type={type} />
            </button>
          </FormContainer.OpenButton>

          <FormContainer.MessageWindow shadow="destructive" name="deleteData">
            <ConfirmDeleteModal id={row.id} />
          </FormContainer.MessageWindow>
        </FormContainer>

        <FormContainer shadow="success">
          <FormContainer.Overlay />
          <EditRow id={row.id} />
        </FormContainer>
      </Table.TableCell>
    </tr>
  );
}

export default TableRow;
