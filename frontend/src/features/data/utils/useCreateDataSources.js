import { useMutation, useQueryClient } from "@tanstack/react-query";
import { createDataSources } from "../../../services/apiData";
import toast from "react-hot-toast";

export function useCreateDataSources() {
  const queryClient = useQueryClient();

  const { mutate: createDataSource, isPending } = useMutation({
    mutationFn: createDataSources,
    onSuccess: () => {
      queryClient.invalidateQueries({
        queryKey: ["dataSources"],
      });

      toast.success("Data source created successfully.");
    },
    onError: (error) => {
      const message =
        error.response?.data?.message ||
        "Failed to create data source. Please try again.";

      console.log(error);
      toast.error(message);
    },
  });

  return { createDataSource, isPending };
}
