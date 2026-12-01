import Button from "../molecules/Button";

import { GhostIcon } from "@solar-icons/react/linear";
import { useNavigate } from "react-router-dom";
import { useThemeContext } from "../../contexts/ThemeContext";

const baseClasses = {
  div: `
    z-10
    flex flex-col
    items-center justify-center
    gap-3
    `,

  p: `
    font-semibold
    `,

  secondP: `
    text-sm
    `,
};
function PageNotFoundComponent({
  title = "Page Not Found",
  description = "The page you&apos;re looking for doesn&apos;t exist or may have been moved",
  buttonContent = "Go back!",
  Icon = GhostIcon,
}) {
  const navigate = useNavigate();
  const { selectedTypeInverse } = useThemeContext();

  return (
    <div
      className={`
        ${baseClasses.div}
        ${selectedTypeInverse === "primary" ? "text-primary-100" : "text-secondary-500"}
      `}
    >
      <Icon size={32} />

      <p className={baseClasses.p}>{title}</p>

      <p className={baseClasses.secondP}>{description}</p>
      <Button type={selectedTypeInverse} onClick={() => navigate(-1)}>
        {buttonContent}
      </Button>
    </div>
  );
}

export default PageNotFoundComponent;
