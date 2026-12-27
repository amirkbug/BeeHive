import api from "./api";

//General settings
export async function getGeneralSettings() {
  const { data } = await api.get("user_settings/general");

  return data;
}

export async function patchGeneralSettings(newGeneralSettings) {
  const formData = new FormData();

  Object.entries(newGeneralSettings).forEach(([key, value]) => {
    if (value === null) {
      return;
    }

    if (value instanceof FileList) {
      if (value.length > 0) {
        formData.append(key, value[0]);
      }
      return;
    }

    formData.append(key, value);
  });

  const { data } = await api.patch("user_settings/general/", formData);

  return data;
}

//Notifications
export async function getNotifications() {
  const { data } = await api.get("user_settings/notifications/");
  return data;
}

export async function patchNotifications(value) {
  const { data } = await api.patch("user_settings/notifications/", value);

  return data;
}

//Customizations
export async function getCustomizations() {
  const { data } = await api.get("user_settings/customization");
  return data;
}

export async function patchCustomization(value) {
  const { data } = await api.patch("user_settings/customization/", value);
  return data;
}
