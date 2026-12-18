import { getCollection } from "astro:content";
export const formatDate = (date: Date) =>
  date.toLocaleDateString("th-TH", {
    day: "numeric",
    month: "short",
    year: "numeric",
    timeZone: "Asia/Bangkok",
  });
export async function entries() {
  const all = await getCollection("blog");
  return all
    .filter((e) => !e.data.draft)
    .sort((a, b) => +b.data.date - +a.data.date);
}
