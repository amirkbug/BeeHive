import api from "../services/api";

const authApi = api;

export async function getCsrfCookie() {
  await authApi.get("accounts/csrf/", {
    skipAuthRefresh: true,
  });
}

export async function login({ email, password }) {
  await getCsrfCookie();

  const { data } = await authApi.post(
    "accounts/login/",
    { email, password },
    {
      skipAuthRefresh: true,
    },
  );

  return data;
}

export async function signUp({ email, password }) {
  await getCsrfCookie();

  const { data } = await authApi.post(
    "accounts/signup",
    {
      email,
      password,
    },
    {
      skipAuthRefresh: true,
    },
  );

  return data;
}

export async function refreshToken() {
  const { data } = await authApi.post(
    "accounts/token/refresh/",
    {},
    {
      skipAuthRefresh: true,
    },
  );

  return data;
}

export async function changePassword(value) {
  const { data } = await api.post("accounts/change-password/", value);

  return data;
}
