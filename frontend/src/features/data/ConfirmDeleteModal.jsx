import IconDoutone from "../../ui/atoms/IconDoutone";
import FormContainer from "../../ui/organs/FormContainer";
import Button from "../../ui/molecules/Button";

import {
  CloseCircleIcon,
  TrashBin2Icon,
} from "@solar-icons/react/line-duotone";
import { deleteData } from "./dataSlice";
import { useDispatch } from "react-redux";

function ConfirmDeleteModal({ id }) {
  const dispatch = useDispatch();

  function handleDelete() {
    dispatch(deleteData(id));
  }

  return (
    <>
      <FormContainer.Logo emoji="🗑️" />
      <FormContainer.Header
        isInMessageModal={true}
        title="Delete Data Source?"
        description="Are you sure you want to delete this data source? This action cannot be undone."
      />
      <FormContainer.Footer
        className="
          justify-between!
          px-0!
        "
      >
        <FormContainer.CloseButton>
          <Button>
            Cancel <IconDoutone size={18} Icon={CloseCircleIcon} />
          </Button>
        </FormContainer.CloseButton>
        <FormContainer.Button
          isTypeInverse
          onClick={handleDelete}
          type="destructive"
        >
          Delete <IconDoutone size={18} Icon={TrashBin2Icon} />
        </FormContainer.Button>
      </FormContainer.Footer>
    </>
  );
}

export default ConfirmDeleteModal;
