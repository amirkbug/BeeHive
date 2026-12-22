import { useQuery } from "@tanstack/react-query";
import { getChosenData } from "../../../services/apiData";

export function useGetChosenData(id, period = "weekly") {
  const { data, isPending, error } = useQuery({
    queryKey: ["chosenData", id, period],
    queryFn: () => getChosenData(id, period),
    retry: false,
  });

  return { data, isPending, error };
}
