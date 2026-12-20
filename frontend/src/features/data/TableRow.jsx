import Table from "../../ui/organs/Table";
import FormContainer from "../../ui/organs/FormContainer";
import IconDoutone from "../../ui/atoms/IconDoutone";
import ConfirmDeleteModal from "./ConfirmDeleteModal";
import EditRow from "./EditRow";

import { TrashBinTrashIcon } from "@solar-icons/react/line-duotone";
import { calculateRowShadowClasses } from "./utils/dataHelpers";

const baseClasses = {
  tr: `
  grid grid-cols-7
  items-center justify-center
  rounded-lg
  text-secondary-500 text-12px
  bg-secondary-100
  transition-shadow
  mx-1

  bg-primary-100
  dark:bg-secondary-500
  `,

  tooltip: `
    w-fit max-w-1/2
    min-w-0
    px-3 py-2
    rounded-lg
    text-xs leading-5
    whitespace-normal
    text-justify
    shadow-lg
    dark:text-secondary-500! dark:bg-primary-100!

    `,
};

function TableRow({ row }) {
  const rowShadowClasses = calculateRowShadowClasses(row);

  return (
    <tr
      key={row.id}
      className={`
        ${baseClasses.tr}
        ${rowShadowClasses}
      `}
    >
      <Table.TableCell item={row}>
        <FormContainer isTypeInverse shadow="destructive">
          <FormContainer.Overlay />
          <FormContainer.OpenButton opens="deleteData">
            <button type="button" aria-label="Delete">
              <IconDoutone Icon={TrashBinTrashIcon} size={16} />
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
