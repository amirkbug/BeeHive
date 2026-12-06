import SearchInput from "./SearchInput";
import SearchResults from "./SearchResults";

import { useState } from "react";
import { useSearchResults } from "./hooks/useSearchResult";

function SearchComponent() {
  const [isOpen, setIsOpen] = useState(false);
  const [search, setSearch] = useState("");
  const searchRegistryResults = useSearchResults(search);

  function handleOpen() {
    setIsOpen((prev) => !prev);
  }

  return (
    <>
      <SearchInput
        setSearch={setSearch}
        search={search}
        onOpen={handleOpen}
        isOpen={isOpen}
      />
      <SearchResults
        search={search}
        isOpen={isOpen}
        searchRegistryResults={searchRegistryResults}
      />
    </>
  );
}

export default SearchComponent;
