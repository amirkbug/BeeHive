import NoData from "../../ui/organs/NoData";
import SearchResult from "./SearchResult";

import { createPortal } from "react-dom";
import { AnimatePresence, motion } from "motion/react";
import { fadeMotion } from "../../utils/motionPresets";

const baseClasses = {
  article: `
    absolute
    top-0
    left-34.75
    overflow-y-auto
    flex flex-col
    w-full max-w-50
    max-h-50
    p-3
    mt-20
    rounded-lg
    shadow-200-BoxShadowM
    search-results

    bg-secondary-500
    dark:bg-primary-100
  `,
};

function SearchResults({ searchRegistryResults, search, isOpen }) {
  return createPortal(
    <AnimatePresence>
      {isOpen && (
        <motion.article
          key="search-results"
          className={baseClasses.article}
          {...fadeMotion}
        >
          {search.trim() && searchRegistryResults.length === 0 ? (
            <NoData title="No Results Found" description="" Icon={null} />
          ) : (
            searchRegistryResults.map((result) => (
              <SearchResult
                icon={result.item.icon}
                key={result.item.id}
                title={result.item.title}
                path={result.item.path}
              />
            ))
          )}
        </motion.article>
      )}
    </AnimatePresence>,
    document.body,
  );
}

export default SearchResults;
