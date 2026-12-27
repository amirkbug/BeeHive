import api from "./api";

export async function getSingleDataSource(id) {
  const { data } = await api.get(`analytics/get-chosen-data/${id}/`);
  return data;
}
