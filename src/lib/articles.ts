import { getCollection, type CollectionEntry } from "astro:content";

export async function getArticles() {
  const entries = await getCollection("archives");
  return entries.sort((a, b) => b.data.date.valueOf() - a.data.date.valueOf());
}

export function formatDate(date: Date) {
  return new Intl.DateTimeFormat("ko-KR", { dateStyle: "long", timeZone: "UTC" }).format(date);
}

export function articlePath(data: CollectionEntry<"archives">["data"]) {
  return `${data.letter ? "/letters" : ""}/${data.id}`;
}
