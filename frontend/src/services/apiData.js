import api from "./api";

export async function getDataSources() {
  const { data } = await api.get(`data/get-data-sources-result/`);

  return data;
}
