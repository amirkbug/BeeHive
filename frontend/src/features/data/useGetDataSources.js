import { useQuery } from "@tanstack/react-query";
import { getDataSources } from "../../services/apiData";

export function useGetDataSources() {
  const { data, isPending, error } = useQuery({
    queryKey: ["dataSources"],
    queryFn: getDataSources,
  });

  return { data, isPending, error };
}
