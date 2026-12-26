import { useQuery } from "@tanstack/react-query";
import { getGeneralSettings } from "../../../../services/apiUserSettings";

export function useGeneralSettings() {
  const { data, error, isPending } = useQuery({
    queryFn: getGeneralSettings,
    queryKey: ["generalSettings"],
  });
  return { data, error, isPending };
}
