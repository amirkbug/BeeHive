const baseClasses = {
  header: `
    flex flex-col
    text-secondary-500
    dark:text-primary-100
  `,
  h1: `
    text-20px font-semibold
  `,
};

function Explanations({ title = "Customize Chart Colors", children }) {
  return (
    <header className={baseClasses.header}>
      <h1 className={baseClasses.h1}>{title}</h1>
      {children}
    </header>
  );
}

export default Explanations;
