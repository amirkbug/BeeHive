export function getSearchRegistryData(data) {
  // Dynamic Data Registry
  const dataSearchRegistry = data.map((row) => ({
    id: `data-${row.id}`,
    title: row.name,
    icon: row.icon_name,
    keywords: [row.name, row.data_provider],
    breadcrumb: ["Data", "Data Sources"],
    path: "/app/data",
    type: "data",
  }));

  // Main Layout Registry
  const layoutSearchRegistry = [
    {
      id: "layout-about",
      title: "About Us",
      icon: "info-circle",
      keywords: ["about", "about us", "team", "company", "beehive"],
      breadcrumb: ["Settings", "About Us"],
      path: "/app/aboutus",
      type: "navigation",
    },
    {
      id: "layout-home",
      title: "Home",
      icon: "home",
      keywords: ["home", "dashboard", "overview"],
      breadcrumb: ["Home"],
      path: "/app/dashboard",
      type: "navigation",
    },
    {
      id: "layout-data",
      title: "Data Sources",
      icon: "database",
      keywords: ["data", "sources", "connections"],
      breadcrumb: ["Data"],
      path: "/app/data",
      type: "navigation",
    },
    {
      id: "layout-analytics",
      title: "Analytics",
      icon: "chart-square",
      keywords: ["data", "charts", "analyse", "analysis"],
      breadcrumb: ["Analytics"],
      path: "/app/analytics",
      type: "navigation",
    },
    {
      id: "layout-settings",
      title: "Settings",
      icon: "settings",
      keywords: ["settings", "preferences", "configuration"],
      breadcrumb: ["Settings"],
      path: "/app/settings",
      type: "navigation",
    },
  ];

  // Settings Registry
  const settingsSearchRegistry = [
    {
      id: "settings-general",
      title: "General",
      icon: "settings-minimalistic",
      keywords: ["general", "account", "preferences"],
      breadcrumb: ["Settings", "General"],
      path: "/app/settings",
      type: "navigation",
    },
    {
      id: "settings-notifications",
      title: "Notifications",
      icon: "bell",
      keywords: ["notifications", "alerts"],
      breadcrumb: ["Settings", "Notifications"],
      path: "/app/settings/notifications",
      type: "navigation",
    },
    {
      id: "settings-customizations",
      title: "Customizations",
      icon: "palette",
      keywords: ["customizations", "appearance", "theme", "design"],
      breadcrumb: ["Settings", "Customizations"],
      path: "/app/settings/customazation",
      type: "navigation",
    },
    {
      id: "settings-kpi-management",
      title: "KPI Management",
      icon: "chart-square",
      keywords: ["kpi", "management", "metrics", "indicators"],
      breadcrumb: ["Settings", "KPI Management"],
      path: "/app/settings/kpi-management/1",
      type: "navigation",
    },
    {
      id: "settings-about",
      title: "About Us",
      icon: "info-circle",
      keywords: ["about", "about us", "information", "beehive"],
      breadcrumb: ["Settings", "About Us"],
      path: "/app/settings/about-us",
      type: "navigation",
    },
  ];

  return [
    ...layoutSearchRegistry,
    ...settingsSearchRegistry,
    ...dataSearchRegistry,
  ];
}
