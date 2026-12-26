import toast from "react-hot-toast";

import { useMutation } from "@tanstack/react-query";
import { changePassword } from "../../../services/apiAuth";

export default function useChangePassword() {
  const { mutate, isPending } = useMutation({
    mutationFn: changePassword,

    onSuccess: () => {
      toast.success("Password changed successfully.");
    },

    onError: () => {
      toast.error("Failed to change password.");
    },
  });

  return { mutate, isPending };
}
