import toast from "react-hot-toast";

import { useMutation, useQueryClient } from "@tanstack/react-query";
import { patchCustomization } from "../../../../services/apiUserSettings";

export function usePatchCustomization() {
  const queryClient = useQueryClient();

  const { mutate, isPending } = useMutation({
    mutationFn: patchCustomization,

    onSuccess: () => {
      queryClient.invalidateQueries({
        queryKey: ["customizations"],
      });
    },

    onError: () => {
      toast.error("Failed to update settings. Please try again.");
    },
  });

  return { mutate, isPending };
}
