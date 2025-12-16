const routes = [
  {
    path: "/auth",
    component: () => import("@/layouts/auth"),
    name: "auth-layout",
    children: [
      {
        path: "sign-in",
        component: () => import("@/pages/auth/sign-in"),
      },
    ],
  },
  {
    path: "/cabinet",
    component: () => import("@/layouts/default"),
    name: "default-layout",
    children: [
      {
        path: "admin",
        name: "cabinet-admin",
        children: [
          {
            path: "home",
            component: () => import("@/pages/cabinet/admin"),
            name: "cabinet-admin-home",
          },
          {
            path: "users",
            component: () => import("@/pages/cabinet/admin/users"),
            name: "cabinet-admin-users",
          },
          {
            path: "users/create",
            component: () => import("@/pages/cabinet/admin/users/Create"),
            name: "cabinet-admin-users-create",
          },
          {
            path: "users/update/:id",
            component: () => import("@/pages/cabinet/admin/users/update/[id]"),
            name: "cabinet-admin-users-update",
          },
          {
            path: "online-devices",
            component: () => import("@/pages/cabinet/admin/online-devices"),
            name: "cabinet-admin-online-devices",
          },
          {
            path: "devices",
            component: () => import("@/pages/cabinet/admin/devices"),
            name: "cabinet-admin-devices",
          },
          {
            path: "devices/:id/activities",
            component: () =>
              import("@/pages/cabinet/admin/devices/[id]/activities"),
            name: "cabinet-admin-device-activities",
          },
          {
            path: "statistics",
            component: () => import("@/pages/cabinet/admin/statistics"),
            name: "cabinet-admin-statistics",
          },
          {
            path: "programs",
            component: () => import("@/pages/cabinet/admin/programs"),
            name: "cabinet-admin-programs",
          },
          {
            path: "program-categories",
            component: () => import("@/pages/cabinet/admin/program-categories"),
            name: "cabinet-admin-program-categories",
          },
        ],
      },
    ],
  },
  {
    path: "/tg-app",
    component: () => import("@/layouts/tg-app"),
    name: "tg-app-layout",
    children: [
      {
        path: "user",
        name: "tg-app-user",
        children: [
          {
            path: "home",
            component: () => import("@/pages/tg-app/user"),
            name: "tg-app-user-home",
          },
        ],
      },
    ],
  },
  {
    path: "/registration/:token",
    component: () => import("@/pages/registration/[token]"),
    name: "registration-token",
  },
];

export default routes;
