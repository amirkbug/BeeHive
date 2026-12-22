import toast from "react-hot-toast";

import { useMutation, useQueryClient } from "@tanstack/react-query";
import { deleteDataSources } from "../../../services/apiData";

export function useDeleteDataSources() {
  const queryClient = useQueryClient();

  const { mutate: deleteSource, isPending } = useMutation({
    mutationFn: deleteDataSources,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["dataSources"] });
      toast.success("Data source deleted successfully.");
    },
    onError: () => {
      toast.error("Failed to delete data source.");
    },
  });

  return { deleteSource, isPending };
}
