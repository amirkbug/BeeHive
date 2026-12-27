import api from "./api";

//kpi-management
export async function getSingleKpi(id) {
  const { data } = await api.get(`dashboard/kpis/${id}`);
  return data;
}

export async function getKpis() {
  const { data } = await api.get("dashboard/kpis");
  return data;
}

export async function patchKpi({ id, value }) {
  const { data } = await api.patch(`dashboard/kpis/${id}/`, value);
  return data;
}
