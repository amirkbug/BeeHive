export async function login({ email, password }) {
  const res = await fetch(
    "http://192.168.222.129:8000/api/v1/accounts/login/",
    {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "Accept": "application/json",
      },
      body: JSON.stringify({ email, password }),
    },
  );

  const data = await res.json();

  return {
    access: data.access,
    refresh: data.refresh,
  };
}
