export const ROUTES = {
  home: "/",
  about: "/about",
  contact: "/contact",
  works: "/works",
  service: (slug: string) => `/services/${slug}`,
} as const;