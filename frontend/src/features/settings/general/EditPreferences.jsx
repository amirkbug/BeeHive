import DropDown from "../../../ui/molecules/DropDown";
import AnimatedIcon from "../../../ui/atoms/AnimatedIcon";
import Button from "../../../ui/molecules/Button";

import { usePatchCustomization } from "../customazation/utils/usePatchCustomization";
import { chartAndKpiColors } from "./utils/defaultValues";

const baseClasses = {
  dropDownButton: `disabled:ring-1 disabled:ring-accent-100`,
};

function EditPreferences({
  mutate,
  isPending,
  customizationPreset,
  syncFrequency,
  language,
}) {
  function handleChange(key, value) {
    mutate({
      [key]: value,
    });
  }

  const {
    mutate: changeColorsBaseOnPreset,
    isPending: changeColorBaseOnPresetIsPending,
  } = usePatchCustomization();

  function handlePreset(value) {
    handleChange("customization_preset", value);

    const colorsBaseOnValue = chartAndKpiColors(value);
    changeColorsBaseOnPreset({
      kpi_colors: colorsBaseOnValue.kpiColors,
      charts_colors: colorsBaseOnValue.chartsColors,
    });
  }

  return (
    <>
      <DropDown
        optionValue={customizationPreset}
        setOptionValue={(value) => handlePreset(value)}
      >
        <DropDown.DropDownButton
          disabled={isPending || changeColorBaseOnPresetIsPending}
          opens="customization_preset"
        >
          <Button isTypeInverse className={baseClasses.dropDownButton}>
            Customization Preset
            <AnimatedIcon position="right" token="md" />
          </Button>
        </DropDown.DropDownButton>

        <DropDown.DropDownUl name="customization_preset">
          <DropDown.DropDownLi value="default">🟡 Default</DropDown.DropDownLi>
          <DropDown.DropDownLi value="ocean">🌊 Ocean</DropDown.DropDownLi>
          <DropDown.DropDownLi value="forest">🌲 Forest</DropDown.DropDownLi>
          <DropDown.DropDownLi value="sunset">☀️ Sunset</DropDown.DropDownLi>
        </DropDown.DropDownUl>
      </DropDown>

      <DropDown
        optionValue={syncFrequency}
        setOptionValue={(value) => handleChange("sync_frequency", value)}
      >
        <DropDown.DropDownButton disabled={isPending} opens="sync_frequency">
          <Button isTypeInverse className={baseClasses.dropDownButton}>
            Sync Frequency
            <AnimatedIcon position="right" token="md" />
          </Button>
        </DropDown.DropDownButton>

        <DropDown.DropDownUl name="sync_frequency">
          <DropDown.DropDownLi value="every_hour">
            🕐 Every Hour
          </DropDown.DropDownLi>
          <DropDown.DropDownLi value="every_6_hours">
            🕕 Every 6 Hours
          </DropDown.DropDownLi>
          <DropDown.DropDownLi value="every_day">
            📅 Every Day
          </DropDown.DropDownLi>
        </DropDown.DropDownUl>
      </DropDown>

      <DropDown
        optionValue={language}
        setOptionValue={(value) => handleChange("language", value)}
      >
        <DropDown.DropDownButton disabled={isPending} opens="language">
          <Button isTypeInverse className={baseClasses.dropDownButton}>
            Language
            <AnimatedIcon position="right" token="md" />
          </Button>
        </DropDown.DropDownButton>

        <DropDown.DropDownUl name="language">
          <DropDown.DropDownLi value="english">🇬🇧 English</DropDown.DropDownLi>
          <DropDown.DropDownLi value="french">🇫🇷 French</DropDown.DropDownLi>
          <DropDown.DropDownLi value="spanish">🇪🇸 Spanish</DropDown.DropDownLi>
        </DropDown.DropDownUl>
      </DropDown>
    </>
  );
}

export default EditPreferences;
