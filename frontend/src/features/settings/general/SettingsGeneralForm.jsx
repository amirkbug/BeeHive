import EditInformation from "./EditInformation";
import Explanations from "../../../ui/atoms/Explanations";
import EditPreferences from "./EditPreferences";
import Line from "../../../ui/atoms/Line";
import Button from "../../../ui/molecules/Button";
import IconDoutone from "../../../ui/atoms/IconDoutone";

import { CheckCircleIcon, RefreshIcon } from "@solar-icons/react/line-duotone";
import { usePatchGeneralSettings } from "./utils/usePatchGeneralSettings";
import { useForm } from "react-hook-form";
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
  const { register, handleSubmit, control, reset, setValue } = useForm({
    defaultValues: {
      ...data,
      profile_pic: null,
    },
  });
  const { mutate, isPending } = usePatchGeneralSettings();

  function onSubmit(data) {
    mutate(data);
  }

  return (
    <form onSubmit={handleSubmit(onSubmit)} className={baseClasses.form}>
      <Explanations title="Edit your profile information.">
        <p>
          Update your username, email, and password, and personalize your
          profile background color.
        </p>
      </Explanations>
      <EditInformation
        setValue={setValue}
        register={register}
        backgroundColor={data.background_color}
        profilePic={data.profile_pic}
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
        control={control}
        customizationPreset={data.customization_preset}
        syncFrequency={data.sync_frequency}
        language={data.language}
      />
      <div className={baseClasses.div}>
        <Button disabled={isPending} onClick={() => reset()} isTypeInverse>
          Reset Changes
          <IconDoutone size={18} isTypeInverse Icon={RefreshIcon} />
        </Button>

        <Button disabled={isPending} htmlType="submit" isTypeInverse>
          Save Changes
          <IconDoutone size={18} isTypeInverse Icon={CheckCircleIcon} />
        </Button>
      </div>
    </form>
  );
}

export default SettingsGeneralForm;
