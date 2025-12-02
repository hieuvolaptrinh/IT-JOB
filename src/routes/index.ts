const Routes = {
  home: "/home",
  about: "/about",
  contact: "/contact",
  login: "/login",
  register: "/register",

  // User routes
  profile: "/profile",
  profileEdit: "/profile/edit",
  resume: "/resume",
  appliedJobs: "/applied-jobs",
  savedJobs: "/saved-jobs",
  messages: "/messages",
  notifications: "/notifications",
  settings: "/settings",

  // Job routes
  jobs: "/jobs",
  jobDetail: (id: string) => `/jobs/${id}`,

  // Community routes
  qa: "/QA",
  blog: "/blog",

  // Company routes
  companies: "/companies",
};

export default Routes;
