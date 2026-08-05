export default function sitemap() {
  const baseUrl = "https://subbiahportfolio.vercel.app";
  const routes = [
    "",
    "/about",
    "/projects",
    "/services",
    "/contact",
    "/skills",
    "/experience",
  ];

  return routes.map((route) => ({
    url: `${baseUrl}${route}`,
    lastModified: new Date(),
    changeFrequency: "weekly",
    priority: route === "" ? 1 : 0.8,
  }));
}