import { useQuery } from "@tanstack/react-query";
import { getNotifications } from "../../../../services/apiUserSettings";

export function useNotifications() {
  const { data, isPending, error } = useQuery({
    queryFn: getNotifications,
    queryKey: ["notifications"],
    retry: 1,
  });
  return { data, isPending, error };
}
