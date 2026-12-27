import EditInformation from "./EditInformation";
import Explanations from "../../../ui/atoms/Explanations";
import EditPreferences from "./EditPreferences";
import Line from "../../../ui/atoms/Line";

import { usePatchGeneralSettings } from "./utils/usePatchGeneralSettings";
const baseClasses = {
  div: `
  flex flex-row
  justify-between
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

function SettingsGeneralForm({ data }) {
  const { mutate, isPending } = usePatchGeneralSettings();

  return (
    <section className={baseClasses.form}>
      <Explanations title="Edit your profile information.">
        <p>
          Update your username, email, and password, and personalize your
          profile background color.
        </p>
      </Explanations>
      <EditInformation
        mutate={mutate}
        isPending={isPending}
        defaultColor={data.background_color}
        profilePic={data.profile_pic}
        username={data.username}
        email={data.email}
      />
      <Line color="bg-secondary-500/10 dark:bg-primary-100/10" />
      <Explanations title="Manage your application preferences.">
        <p>
          Configure your sync frequency, choose a language, and select a
          customization preset to personalize your dashboard experience.
        </p>
      </Explanations>
      <EditPreferences
        isPending={isPending}
        mutate={mutate}
        customizationPreset={data.customization_preset}
        syncFrequency={data.sync_frequency}
        language={data.language}
      />
    </section>
  );
}

export default SettingsGeneralForm;
