import { useQuery } from "@tanstack/react-query";
import { getDataSources } from "../../services/apiData";
import { useSearchParams } from "react-router-dom";

export function useGetDataSources() {
  const [searchParams] = useSearchParams();

  const period = searchParams.get("period") || "weekly";

  const { data, isPending, error } = useQuery({
    queryKey: ["dataSources", period],
    queryFn: () => getDataSources(period),
  });

  return { data, isPending, error };
}
