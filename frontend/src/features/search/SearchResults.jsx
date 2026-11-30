import NoData from "../../ui/organs/NoData";
import SearchResult from "./SearchResult";

import { createPortal } from "react-dom";

const baseClasses = {
  article: `
  absolute
  top-0
  left-34.75
  overflow-y-auto
  flex flex-col
  w-full max-w-55
  max-h-50
  p-3
  mt-20
  rounded-lg
  shadow-200-BoxShadowM
  search-results
  `,
};

function SearchResults({
  searchRegistryResults,
  search,
  selectedTypeInverse,
  isOpen,
}) {
  return createPortal(
    <article
      className={`
        ${baseClasses.article}
        ${selectedTypeInverse === "secondary" ? "bg-secondary-500" : "bg-primary-100"}
        ${search && isOpen ? "pointer-events-auto opacity-100" : "pointer-events-none opacity-0"}
      `}
    >
      {search.trim() && searchRegistryResults.length === 0 ? (
        <NoData title="No Results Found" description="" Icon={null} isInverse />
      ) : (
        searchRegistryResults.map((result) => (
          <SearchResult
            selectedTypeInverse={selectedTypeInverse}
            icon={result.item.icon}
            key={result.item.id}
            title={result.item.title}
            path={result.item.path}
          />
        ))
      )}
    </article>,
    document.body,
  );
}

export default SearchResults;
