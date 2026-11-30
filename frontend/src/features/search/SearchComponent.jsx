import SearchInput from "./SearchInput";
import SearchResults from "./SearchResults";

import { useState } from "react";
import { useThemeContext } from "../../contexts/ThemeContext";
import { useSearchResults } from "./hooks/useSearchResult";

function SearchIconV2Component() {
  const [isOpen, setIsOpen] = useState(false);
  const [search, setSearch] = useState("");
  const { type, selectedTypeInverse } = useThemeContext();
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
        type={type}
        selectedTypeInverse={selectedTypeInverse}
      />
      <SearchResults
        search={search}
        isOpen={isOpen}
        selectedTypeInverse={selectedTypeInverse}
        searchRegistryResults={searchRegistryResults}
      />
    </>
  );
}

export default SearchIconV2Component;
