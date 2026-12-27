import toast from "react-hot-toast";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { patchKpi } from "../../../services/apiDashboard";

export function usePatchKpi() {
  const queryClient = useQueryClient();

  const { mutate, isPending } = useMutation({
    mutationFn: patchKpi,

    onSuccess: (_, variables) => {
      queryClient.invalidateQueries({
        queryKey: ["singleKpi", variables.id],
      });

      queryClient.invalidateQueries({
        queryKey: ["kpis"],
      });

      toast.success("KPI updated successfully.");
    },

    onError: () => {
      toast.error("Failed to update KPI. Please try again.");
    },
  });

  return { mutate, isPending };
}
