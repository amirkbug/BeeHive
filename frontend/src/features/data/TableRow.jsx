import Table from "../../ui/organs/Table";
import FormContainer from "../../ui/organs/FormContainer";
import IconDoutone from "../../ui/atoms/IconDoutone";
import ConfirmDeleteModal from "./ConfirmDeleteModal";
import InnerLoading from "../../pages/InnerLoading";

import { TrashBinTrashIcon } from "@solar-icons/react/line-duotone";
import { calculateRowShadowClasses } from "./utils/dataHelpers";
import { useDeleteDataSources } from "./utils/useDeleteDataSources";
import { useDispatch, useSelector } from "react-redux";
import { choseData } from "./utils/dataSlice";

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
  const id = useSelector((state) => state.data.chosenId);
  const rowShadowClasses = calculateRowShadowClasses(row, id);
  const { deleteSource, isPending } = useDeleteDataSources();
  const dispatch = useDispatch();

  return (
    <tr
      onClick={() => dispatch(choseData({ id: row.id }))}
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
            {isPending ? (
              <InnerLoading />
            ) : (
              <button type="button" aria-label="Delete">
                <IconDoutone Icon={TrashBinTrashIcon} size={16} />
              </button>
            )}
          </FormContainer.OpenButton>

          <FormContainer.MessageWindow shadow="destructive" name="deleteData">
            <ConfirmDeleteModal id={row.id} deleteSource={deleteSource} />
          </FormContainer.MessageWindow>
        </FormContainer>
      </Table.TableCell>
    </tr>
  );
}

export default TableRow;
