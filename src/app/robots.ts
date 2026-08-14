import { MetadataRoute } from "next";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: {
      userAgent: "*",
      allow: "/",
      disallow: ["/checkout", "/admin"],
    },
    sitemap: "https://skzm.com/sitemap.xml",
  };
}
