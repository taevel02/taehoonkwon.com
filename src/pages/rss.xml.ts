import { articlePath, getArticles } from "../lib/articles";

export async function GET() {
  const entries = await getArticles();
  const body = `<?xml version="1.0" encoding="UTF-8"?><rss version="2.0"><channel><title>Taehoon Kwon</title><link>https://taehoonkwon.com</link><description>글과 사랑, 그리고 행복을 추구합니다.</description>${entries.map((entry) => `<item><title><![CDATA[${entry.data.title.replaceAll("]]>", "]]]]><![CDATA[>")}]]></title><link>https://taehoonkwon.com${articlePath(entry.data)}</link><guid isPermaLink="false">https://taehoonkwon.com/archives/${entry.data.id}</guid><pubDate>${entry.data.date.toUTCString()}</pubDate></item>`).join("")}</channel></rss>`;
  return new Response(body, { headers: { "Content-Type": "application/rss+xml" } });
}
