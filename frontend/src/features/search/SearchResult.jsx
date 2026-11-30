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
  `,

  div: `
  flex flex-col
  text-12px
  `,

  h4: `
  font-semibold
  `,
};

function SearchResult({ title, path, icon, selectedTypeInverse }) {
  const navigate = useNavigate();

  return (
    <li
      onClick={() => navigate(`${path}`)}
      className={`
        ${baseClasses.li}
        ${selectedTypeInverse === "secondary" ? "text-primary-100 hover:bg-secondary-300/35" : "text-secondary-500 hover:bg-secondary-200"}
      `}
    >
      <SearchResultIcon icon={icon} selectedTypeInverse={selectedTypeInverse} />
      <div className={baseClasses.div}>
        <h4 className={baseClasses.h4}>{title}</h4>
        <p
          className={`
            ${selectedTypeInverse === "secondary" ? "text-primary-300" : "text-secondary-300"}
          `}
        >
          {path.replaceAll("/app/", "").replaceAll("/", " > ")}
        </p>
      </div>
    </li>
  );
}

export default SearchResult;
