import toast from "react-hot-toast";

import { useMutation, useQueryClient } from "@tanstack/react-query";

import { patchNotifications } from "../../../../services/apiUserSettings";

export function usePatchNotifications() {
  const queryClient = useQueryClient();

  const { mutate, isPending, error } = useMutation({
    mutationFn: patchNotifications,

    onSuccess: () => {
      queryClient.invalidateQueries({
        queryKey: ["notifications"],
      });
    },

    onError: () => {
      toast.error("Failed to update notification settings.");
    },
  });

  return { mutate, isPending, error };
}
