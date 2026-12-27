import toast from "react-hot-toast";

import { useMutation, useQueryClient } from "@tanstack/react-query";
import { patchGeneralSettings } from "../../../../services/apiUserSettings";

export function usePatchGeneralSettings() {
  const queryClient = useQueryClient();

  const { mutate, isPending } = useMutation({
    mutationFn: patchGeneralSettings,

    onSuccess: () => {
      queryClient.invalidateQueries({
        queryKey: ["generalSettings"],
      });
    },

    onError: () => {
      toast.error("Failed to update settings. Please try again.");
    },
  });

  return { mutate, isPending };
}
