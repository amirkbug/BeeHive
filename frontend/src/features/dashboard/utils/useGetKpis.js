import { useQuery } from "@tanstack/react-query";
import { getKpis } from "../../../services/apiDashboard";

export function useGetKpis() {
  const { data, isPending, error } = useQuery({
    queryFn: getKpis,
    queryKey: ["kpis"],
  });
  return { data, isPending, error };
}
