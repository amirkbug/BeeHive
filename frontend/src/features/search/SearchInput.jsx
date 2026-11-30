import IconDoutone from "../../ui/atoms/IconDoutone";

import { MagnifierIcon } from "@solar-icons/react/line-duotone";

const baseClasses = {
  div: `
  has-focus-visible:shadow-300-BoxShadowM
  flex flex-row
  transition-all
  hover:shadow-300-BoxShadowM
  rounded-full
  max-w-50sdf
  `,

  button: `
  flex flex-col
  items-center justify-center
  size-10
  gap-2.5
  pl-2.5
  focus:non
  appearance-none
  `,

  input: `
  pl-2
  outline-none
  transition-opacity duration-100
  focus:outline-none
  appearance-none
  min-w-10
  text-14px
`,
};

function SearchInput({
  onOpen,
  isOpen,
  type,
  selectedTypeInverse,
  search,
  setSearch,
}) {
  return (
    <div
      className={`
        ${baseClasses.div}
        ${type === "primary" ? "bg-secondary-500" : "bg-primary-100"}
        ${isOpen ? "w-1/5" : "size-10"}
      `}
    >
      <button
        onClick={onOpen}
        className={`
          ${baseClasses.button}
        `}
      >
        <IconDoutone
          Icon={MagnifierIcon}
          type={selectedTypeInverse}
          size={20}
        />
      </button>
      <input
        autoComplete="off"
        value={search}
        onChange={(e) => setSearch(e.target.value)}
        className={`
          ${baseClasses.input}
          ${type === "primary" ? "text-primary-100 placeholder:text-primary-500" : "text-secondary-500 placeholder:text-secondary-200"}
          ${isOpen ? "opacity-100 delay-20" : "opacity-0 delay-0"}
        `}
        name="search"
        type="text"
        placeholder="Search here ..."
      />
    </div>
  );
}

export default SearchInput;
