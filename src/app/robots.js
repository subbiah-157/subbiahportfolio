export default function robots() {
  return {
    rules: [
      {
        userAgent: "*",
        allow: "/",
      },
    ],
    sitemap:
      "https://subbiahportfolio.vercel.app/sitemap.xml",
  };
}