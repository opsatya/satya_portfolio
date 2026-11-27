import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Robots",
};

export default function robots() {
  return {
    rules: [
      {
        userAgent: "*",
        allow: "/",
      },
    ],
    sitemap: "https://satyajeet.dev/sitemap.xml",
  };
}
