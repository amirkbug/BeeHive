import api from "./api";

export async function getDataSources() {
  const { data } = await api.get(`data/get-data-sources-result/`);

  return data;
}

export async function deleteDataSources(id) {
  await api.delete(`data/delete-data-sources/${id}/`);
}

export async function createDataSources(newDataSource) {
  const { data } = await api.post("/data/create-data-source/", newDataSource);
  return data;
}

export async function getChosenData(id, period) {
  const { data } = await api.get(`analytics/get-chosen-data/${id}/`, {
    params: { period },
  });

  return data;
}
