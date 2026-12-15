import { site } from "@/data/site";
export default function sitemap() { return ["", "/menu"].map((p) => ({ url: site.url + p })); }
