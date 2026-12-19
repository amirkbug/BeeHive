import { Suspense } from "react";
import Navigation from "../features/settings/Navigation";
import { Outlet } from "react-router-dom";
import InnerLoading from "./InnerLoading";

const baseClasses = {
  div: `
  w-full h-full
  py-3
  pl-5
  pr-10
  overflow-auto
  `,

  section: `
  w-full h-full
  px-6 py-5
  rounded-lg
  bg-primary-100
  dark:bg-secondary-500
  `,

  main: `
  flex flex-row
  items-center justify-start
  w-full h-full
  gap-4
  p-2.5
  `,
};

function Settings() {
  return (
    <div className={baseClasses.div}>
      <section className={baseClasses.section}>
        <main className={baseClasses.main}>
          <Navigation />
          <Suspense fallback={<InnerLoading />}>
            <Outlet />
          </Suspense>
        </main>
      </section>
    </div>
  );
}

export default Settings;
