import SearchResultIcon from "./SearchResultIcon";

import { useNavigate } from "react-router-dom";

const baseClasses = {
  li: `
  flex flex-row
  gap-2
  p-2
  rounded-lg
  transition-all
  cursor-pointer

  text-primary-100 hover:bg-secondary-300/35
  dark:text-secondary-500 dark:hover:bg-secondary-200
  `,

  div: `
  flex flex-col
  text-12px
  `,

  h4: `
  font-semibold
  `,

  p: `
  text-primary-300
  dark:text-secondary-300
  `,
};

function SearchResult({ title, path, icon }) {
  const navigate = useNavigate();

  return (
    <li
      onClick={() => navigate(`${path}`)}
      className={`
        ${baseClasses.li}
      `}
    >
      <SearchResultIcon icon={icon} />
      <div className={baseClasses.div}>
        <h4 className={baseClasses.h4}>{title}</h4>
        <p className={baseClasses.p}>
          {path.replaceAll("/app/", "").replaceAll("/", " > ")}
        </p>
      </div>
    </li>
  );
}

export default SearchResult;
