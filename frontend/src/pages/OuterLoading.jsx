import AuthenticationLayout from "../features/authentication/AuthenticationLayout";
const baseClasses = {
  p: `
  text-28px text-secondary-4400
  dark:text-primary-100
  z-100
  `,

  span: `
    inline-block
    w-5
    text-left
    after:content-['']
    after:animate-loading-dots
  `,
};

function OuterLoading() {
  return (
    <AuthenticationLayout>
      <AuthenticationLayout.Overlay />
      <p className={baseClasses.p}>
        Loading
        <span className={baseClasses.span} />
      </p>
    </AuthenticationLayout>
  );
}

export default OuterLoading;
