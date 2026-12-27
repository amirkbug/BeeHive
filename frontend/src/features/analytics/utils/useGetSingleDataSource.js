import { useQuery } from "@tanstack/react-query";
import { getSingleDataSource } from "../../../services/apiAnalytics";

function useGetSingleDataSource(id) {
  const { data, isPending, error } = useQuery({
    queryKey: ["singleDataSource", id],
    queryFn: () => getSingleDataSource(id),
    enabled: !!id,
  });

  return { data, isPending, error };
}

export default useGetSingleDataSource;
