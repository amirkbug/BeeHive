import Button from "../molecules/Button";

import { GhostIcon } from "@solar-icons/react/linear";
import { useNavigate } from "react-router-dom";

const baseClasses = {
  div: `
    z-10
    flex flex-col
    items-center justify-center
    gap-3
    text-secondary-500
    dark:text-primary-100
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
  description = "The page you're looking for doesn't exist or may have been moved",
  buttonContent = "Go back!",
  Icon = GhostIcon,
}) {
  const navigate = useNavigate();

  return (
    <div className={baseClasses.div}>
      <Icon size={32} />

      <p className={baseClasses.p}>{title}</p>

      <p className={baseClasses.secondP}>{description}</p>
      <Button isTypeInverse onClick={() => navigate(-1)}>
        {buttonContent}
      </Button>
    </div>
  );
}

export default PageNotFoundComponent;
