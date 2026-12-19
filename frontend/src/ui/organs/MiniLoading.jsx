const base = {
  p: `
    z-100
    text-secondary-4400
    dark:text-primary-100
    pl-0.5
    `,
  span: `
    inline-block
    w-5
    text-left
    after:content-[''] after:animate-loading-dots
    `,
};

function MiniLoading() {
  return (
    <p className={base.p}>
      Loading
      <span className={base.span}></span>
    </p>
  );
}

export default MiniLoading;
