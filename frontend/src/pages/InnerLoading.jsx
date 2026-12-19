const baseClasses = {
  container: `
    w-full
    flex
    items-center
    justify-center
    m-auto
  `,

  spinner: `
    w-10
    h-10
    rounded-full
    border-[7px]
    border-accent-100
    border-t-primary-100
    dark:border-accent-100
    dark:border-t-primary-100
    animate-spin
  `,
};

function InnerLoading() {
  return (
    <div className={baseClasses.container}>
      <div className={baseClasses.spinner} role="status" aria-label="Loading" />
    </div>
  );
}

export default InnerLoading;
