import { site } from "@/data/site";

export default function sitemap() {
  return ["", "/properties", "/about", "/careers", "/contact", "/terms-and-conditions"].map(
    (p) => ({ url: site.url + p }),
  );
}
