import { useQuery } from "@tanstack/react-query";
import { getCustomizations } from "../../../../services/apiUserSettings";

export function useGetCustomizations() {
  const { data, isPending, error } = useQuery({
    queryFn: getCustomizations,
    queryKey: ["customizations"],
  });

  return { data, isPending, error };
}
