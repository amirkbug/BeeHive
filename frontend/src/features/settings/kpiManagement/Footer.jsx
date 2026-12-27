import FormButtons from "./FormButtons";
import Pagination from "./Pagination";

const baseClasses = {
  footer: `
    flex flex-row
    items-center justify-center
    w-full
    gap-2
    mt-5
    px-2
  `,
};

function Footer({ reset, kpisIds, mutateIsPending }) {
  return (
    <footer className={baseClasses.footer}>
      <FormButtons mutateIsPending={mutateIsPending} reset={reset} />
      <Pagination kpisIds={kpisIds} />
    </footer>
  );
}

export default Footer;
