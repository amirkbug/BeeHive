import toast from "react-hot-toast";

import { useMutation, useQueryClient } from "@tanstack/react-query";
import { useDispatch } from "react-redux";

import { patchGeneralSettings } from "../../../../services/apiUserSettings";
import { setUserBackgroundColor } from "../../../../features/settings/settingsSlice";

export function usePatchGeneralSettings() {
  const queryClient = useQueryClient();
  const dispatch = useDispatch();

  const { mutate, isPending } = useMutation({
    mutationFn: patchGeneralSettings,

    onSuccess: () => {
      queryClient.invalidateQueries({
        queryKey: ["generalSettings"],
      });

      toast.success("Settings updated successfully.");
    },

    onError: (error, variables) => {
      if (variables.background_color) {
        const previousSettings = queryClient.getQueryData(["generalSettings"]);

        if (previousSettings?.background_color) {
          dispatch(setUserBackgroundColor(previousSettings.background_color));
        }
      }

      console.error("Settings update error:", error.response?.data);
      toast.error("Failed to update settings. Please try again.");
    },
  });

  return { mutate, isPending };
}
