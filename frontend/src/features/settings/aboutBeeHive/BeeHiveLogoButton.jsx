import Logo from "../../../ui/atoms/Logo";

function BeeHiveLogoButton({ onOpen }) {
  return (
    <button onClick={onOpen}>
      <Logo isInverseType logoType="primary" token="xll" />
    </button>
  );
}

export default BeeHiveLogoButton;
