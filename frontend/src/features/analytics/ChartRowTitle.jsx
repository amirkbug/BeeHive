import IconDoutone from "../../ui/atoms/IconDoutone";
import Button from "../../ui/molecules/Button";

const baseClasses = {
  secondDiv: `
    w-full
    pl-4
    pr-10
    `,

  button: `
    justify-start
    w-full
    `,
};

function ChartRowTitle({ Icon, time }) {
  return (
    <div className={baseClasses.secondDiv}>
      <Button isTypeInverse className={baseClasses.button} token="sm" disabled>
        <IconDoutone isTypeInverse size={16} Icon={Icon} /> {time}
      </Button>
    </div>
  );
}

export default ChartRowTitle;
