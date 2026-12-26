import DropDown from "../../../ui/molecules/DropDown";
import AnimatedIcon from "../../../ui/atoms/AnimatedIcon";
import Button from "../../../ui/molecules/Button";

import { Controller } from "react-hook-form";

const baseClasses = {
  dropDownButton: `disabled:ring-1 disabled:ring-accent-100`,
};

function EditPreferences({ control, changeGeneralSettingsIsPending }) {
  return (
    <>
      <Controller
        name="customization_preset"
        control={control}
        render={({ field }) => (
          <DropDown setOptionValue={field.onChange} optionValue={field.value}>
            <DropDown.DropDownButton
              disabled={changeGeneralSettingsIsPending}
              opens="customization_preset"
            >
              <Button isTypeInverse className={baseClasses.dropDownButton}>
                Customization Preset
                <AnimatedIcon position="right" token="md" />
              </Button>
            </DropDown.DropDownButton>

            <DropDown.DropDownUl name="customization_preset">
              <DropDown.DropDownLi value="default">
                🟡 Default
              </DropDown.DropDownLi>
              <DropDown.DropDownLi value="ocean">🌊 Ocean</DropDown.DropDownLi>
              <DropDown.DropDownLi value="forest">
                🌲 Forest
              </DropDown.DropDownLi>
              <DropDown.DropDownLi value="sunset">
                ☀️ Sunset
              </DropDown.DropDownLi>
            </DropDown.DropDownUl>
          </DropDown>
        )}
      />

      <Controller
        name="sync_frequency"
        control={control}
        render={({ field }) => (
          <DropDown setOptionValue={field.onChange} optionValue={field.value}>
            <DropDown.DropDownButton
              disabled={changeGeneralSettingsIsPending}
              opens="sync_frequency"
            >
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
        )}
      />

      <Controller
        name="language"
        control={control}
        render={({ field }) => (
          <DropDown setOptionValue={field.onChange} optionValue={field.value}>
            <DropDown.DropDownButton
              disabled={changeGeneralSettingsIsPending}
              opens="language"
            >
              <Button isTypeInverse className={baseClasses.dropDownButton}>
                Language
                <AnimatedIcon position="right" token="md" />
              </Button>
            </DropDown.DropDownButton>

            <DropDown.DropDownUl name="language">
              <DropDown.DropDownLi value="english">
                🇬🇧 English
              </DropDown.DropDownLi>
              <DropDown.DropDownLi value="french">
                🇫🇷 French
              </DropDown.DropDownLi>
              <DropDown.DropDownLi value="spanish">
                🇪🇸 Spanish
              </DropDown.DropDownLi>
            </DropDown.DropDownUl>
          </DropDown>
        )}
      />
    </>
  );
}

export default EditPreferences;
