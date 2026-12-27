import Fuse from "fuse.js";
import { getSearchRegistryData } from "../utils/searchRegistry";
import { useGetDataSources } from "../../data/utils/useGetDataSources";

export function useSearchResults(search) {
  const { data, isPending, error } = useGetDataSources();
  const searchRegistryData = getSearchRegistryData(
    isPending || error ? [] : data,
  );

  const fuse = new Fuse(searchRegistryData, {
    includeScore: true,
    threshold: 0.3,
    ignoreLocation: true,
    keys: [
      {
        name: "title",
        weight: 2,
      },
      {
        name: "keywords",
        weight: 1.5,
      },
      {
        name: "breadcrumb",
        weight: 0.5,
      },
    ],
  });

  return fuse.search(search.toLowerCase());
}
