import ToggleButton from "../../../ui/molecules/ToggleButton";

import { NavLink } from "react-router-dom";

const baseClasses = {
  section: `
    flex flex-row
    gap-2
    `,

  button: `
    size-7!
    rounded-full!
  `,

  navLink: `
   group
  `,
};

function Pagination({ kpisIds }) {
  return (
    <section className={baseClasses.section}>
      {kpisIds.map((id, i) => (
        <NavLink
          key={id}
          to={`/app/settings/kpi-management/${id}`}
          className={baseClasses.navLink}
        >
          <ToggleButton isReverse className={baseClasses.button}>
            {i + 1}
          </ToggleButton>
        </NavLink>
      ))}
    </section>
  );
}

export default Pagination;
