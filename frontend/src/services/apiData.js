import api from "./api";

export async function getDataSources(period = "weekly") {
  const { data } = await api.get("data/get-data-sources-result/", {
    params: { period },
  });

  return data;
}
