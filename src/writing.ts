import { getCollection } from "astro:content";
export const labels = { blog: "บทความ", notes: "บันทึกสั้น" };
export const formatDate = (date: Date) =>
  date.toLocaleDateString("th-TH", {
    day: "numeric",
    month: "short",
    year: "numeric",
    timeZone: "Asia/Bangkok",
  });
export async function entries() {
  const all = [
    ...(await getCollection("blog")),
    ...(await getCollection("notes")),
  ];
  return all
    .filter((e) => !e.data.draft)
    .sort((a, b) => +b.data.date - +a.data.date);
}
