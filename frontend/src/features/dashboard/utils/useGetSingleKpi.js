import { useQuery } from "@tanstack/react-query";
import { getSingleKpi } from "../../../services/apiDashboard";

export function useGetSingleKpi(id) {
  const { data, isPending, error } = useQuery({
    queryFn: () => getSingleKpi(id),
    queryKey: ["singleKpi", id],
    enabled: !!id,
  });

  return { data, isPending, error };
}
