export const menu = [
  { label: "Dashboard", icon: "dashboard", href: "/dashboard" },
  { label: "Tasks", icon: "tasks", href: "/tasks", badge: "12+" },
  { label: "Calendar", icon: "calendar", href: "/calendar" },
  { label: "Analytics", icon: "analytics", href: "/analytics" },
  { label: "Reports", icon: "reports", href: "/reports" },
  { label: "Team", icon: "team", href: "/team" },
];

export const general = [
  { label: "Settings", icon: "settings" },
  { label: "Help", icon: "help" },
  { label: "Logout", icon: "logout" },
];

export const allRoutes = [...menu, ...general].filter((i) => i.href);

export const getTitle = (pathname) =>
  allRoutes.find((i) => pathname === i.href || pathname.startsWith(i.href + "/"))
    ?.label ?? "Dashboard";
