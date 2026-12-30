import { getCollection } from "astro:content";

export async function getArticles() {
  const entries = await getCollection("archives");
  return entries.sort((a, b) => b.data.date.valueOf() - a.data.date.valueOf());
}

export function formatDate(date: Date) {
  return new Intl.DateTimeFormat("ko-KR", { dateStyle: "long", timeZone: "UTC" }).format(date);
}

export const letterLabels = { annual: "연간 서한", semiannual: "반기 서한" };
