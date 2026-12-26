import InnerLoading from "../../../pages/InnerLoading";
import NoData from "../../../ui/organs/NoData";
import SettingsGeneralForm from "./SettingsGeneralForm";

import { useGeneralSettings } from "./utils/useGeneralSettings";
import { DangerTriangleIcon } from "@solar-icons/react/line-duotone";

const baseClasses = {
  div: `
  flex
  items-center justify-center
  w-full h-full
  `,

  form: `
  flex flex-col
  justify-start
  w-full h-full
  gap-5
  px-4
  pb-4
  overflow-y-auto
  `,
};

function SettingsGeneral() {
  const { data, isPending, error } = useGeneralSettings();

  if (isPending) {
    return <InnerLoading />;
  }
  if (error) {
    return (
      <div
        className={`
          ${baseClasses.div}
        `}
      >
        <NoData
          Icon={DangerTriangleIcon}
          title="Unable to load settings"
          description="We couldn't retrieve your general settings. Please try again later."
        />
      </div>
    );
  }
  return <SettingsGeneralForm data={data} />;
}

export default SettingsGeneral;
