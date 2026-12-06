import NavigationButtons from "./NavigationButtons";

const baseClasses = {
  nav: `
  flex flex-col shrink-0
  items-start justify-start
  h-full
  gap-8
  px-4 
  pr-7
  pb-4
  border-r

  dark:border-primary-100/10
  border-secondary-500/10
  `,
};

function Navigation() {
  return (
    <nav className={baseClasses.nav}>
      <NavigationButtons />
    </nav>
  );
}

export default Navigation;
