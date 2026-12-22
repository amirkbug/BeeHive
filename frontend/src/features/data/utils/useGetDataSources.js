import { useQuery } from "@tanstack/react-query";
import { getDataSources } from "../../../services/apiData";

// BUG : fix it we should send the params in the url too and we should put it in the key
export function useGetDataSources() {
  const { data, isPending, error } = useQuery({
    queryKey: ["dataSources"],
    queryFn: getDataSources,
  });

  return { data, isPending, error };
}
