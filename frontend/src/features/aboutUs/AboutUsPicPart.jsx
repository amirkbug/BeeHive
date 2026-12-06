import verticalLogo from "../../assets/NontoastLogo/verticalLogo.png";
import Logo from "../../ui/atoms/Logo";

const baseClasses = {
  baseDivClasses: `
    flex flex-col flex-1
    items-center justify-center
    h-full max-w-100
    p-2.5
    rounded-lg
    `,

  firstDiv: `
    dark:bg-primary-100
    bg-secondary-500
    `,

  secondDiv: `
    pt-8 pr-8
    bg-[#191919]
  `,

  img: `
    object-contain object-center
    w-full h-full
  `,
};

function AboutUsPicPart({ picType = "logo" }) {
  if (picType === "logo") {
    return (
      <div
        className={`
          ${baseClasses.baseDivClasses}
          ${baseClasses.firstDiv}
        `}
      >
        <Logo logoType="primary" isInverseType token="xll" />
        <Logo logoType="secondary" isInverseType token="xll" />
      </div>
    );
  }
  return (
    <div
      className={`
        ${baseClasses.baseDivClasses}
        ${baseClasses.secondDiv}
      `}
    >
      <img
        className={baseClasses.img}
        src={verticalLogo}
        alt="NONETOAST Studio logo"
      />
    </div>
  );
}

export default AboutUsPicPart;
