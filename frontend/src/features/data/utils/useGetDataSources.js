import { useQuery } from "@tanstack/react-query";
import { getDataSources } from "../../../services/apiData";

export function useGetDataSources() {
  const { data, isPending, error } = useQuery({
    queryKey: ["dataSources"],
    queryFn: getDataSources,
  });

  console.log(data);

  return { data, isPending, error };
}
