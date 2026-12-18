import rss from "@astrojs/rss";
import type { APIRoute } from "astro";
import { entries } from "../writing";
export const GET: APIRoute = async ({ site }) =>
  rss({
    site: site!,
    title: "Rachanont",
    description: "บทความและบันทึกสั้นของ Rachanont",
    items: (await entries()).map(({ collection, id, data }) => ({
      title: data.title,
      description: data.description,
      pubDate: data.date,
      link: "/" + collection + "/" + id + "/",
    })),
  });
