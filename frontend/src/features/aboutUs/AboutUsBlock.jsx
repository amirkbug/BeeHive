import Line from "../../ui/atoms/Line";
import AboutUsPicPart from "./AboutUsPicPart";

const baseClasses = {
  section: `
    flex flex-row
    items-center justify-center
    w-full h-full
    gap-5
    px-3
    `,

  div: `
    flex flex-col flex-2
    items-start justify-center
    gap-1
    text-secondary-500
    dark:text-primary-100
    `,

  header: `
    w-full
    text-20px font-semibold
    `,

  line: `
    bg-secondary-500/10!
    dark:bg-primary-100/10!
    `,

  p: `
    text-14px text-justify
    `,
};

function AboutUsBlock({
  title = "About NONETOAST Studio 🍞",
  children,
  picType = "logo",
}) {
  return (
    <section className={baseClasses.section}>
      {picType === "logo" && <AboutUsPicPart picType="logo" />}
      <div
        className={`
          ${baseClasses.div}
        `}
      >
        <header className={baseClasses.header}>
          {title}
          <Line className={baseClasses.line} orientation="vertical" />
        </header>

        <p className={baseClasses.p}>{children}</p>
      </div>
      {picType === "pic" && <AboutUsPicPart picType="pic" />}
    </section>
  );
}

export default AboutUsBlock;
