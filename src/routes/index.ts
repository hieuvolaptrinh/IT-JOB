const Routes = {
  home: "/home",
  about: "/about",
  contact: "/contact",
  login: "/login",
  register: "/register",

  // User routes
  profile: "/profile",
  profileEdit: "/profile/edit",

  // Dashboard routes (employee)
  dashboard: "/dashboard",
  dashboardResume: "/dashboard/resume",
  dashboardAppliedJobs: "/dashboard/applied-jobs",
  dashboardSavedJobs: "/dashboard/saved-jobs",
  dashboardMessages: "/dashboard/messages",
  dashboardSettings: "/dashboard/settings",

  // Job routes
  jobs: "/jobs",
  jobDetail: (id: string) => `/jobs/${id}`,

  // Community routes
  qa: "/QA",
  blog: "/blog",
  notifications: "/notifications",

  // Company routes
  companies: "/companies",
};

export default Routes;
