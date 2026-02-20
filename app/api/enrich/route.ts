import { NextRequest, NextResponse } from "next/server";
import { z } from "zod";
import { EnrichmentResult } from "@/lib/types";

const payloadSchema = z.object({
  companyName: z.string().min(1),
  website: z.string().url()
});

const cache = new Map<string, EnrichmentResult>();

function pickBullets(markdown: string) {
  return markdown
    .split("\n")
    .map((line) => line.replace(/^[-*#\d.\s]+/, "").trim())
    .filter((line) => line.length > 35 && line.length < 150)
    .slice(0, 6);
}

function pickKeywords(text: string) {
  const stop = new Set(["their", "about", "with", "from", "that", "this", "your", "have", "will", "into", "more"]);
  const counts = new Map<string, number>();
  text
    .toLowerCase()
    .replace(/[^a-z\s]/g, " ")
    .split(/\s+/)
    .filter((word) => word.length > 4 && !stop.has(word))
    .forEach((word) => counts.set(word, (counts.get(word) ?? 0) + 1));

  return [...counts.entries()]
    .sort((a, b) => b[1] - a[1])
    .slice(0, 8)
    .map(([word]) => word);
}

async function scrape(url: string, apiKey: string) {
  const response = await fetch("https://api.firecrawl.dev/v1/scrape", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${apiKey}`
    },
    body: JSON.stringify({
      url,
      formats: ["markdown"],
      onlyMainContent: true
    })
  });

  if (!response.ok) return null;
  const payload = (await response.json()) as { success: boolean; data?: { markdown?: string; metadata?: { sourceURL?: string } } };
  if (!payload.success || !payload.data?.markdown) return null;
  return {
    markdown: payload.data.markdown,
    sourceUrl: payload.data.metadata?.sourceURL ?? url
  };
}

export async function POST(request: NextRequest) {
  const parsed = payloadSchema.safeParse(await request.json());
  if (!parsed.success) return NextResponse.json({ error: "Invalid payload" }, { status: 400 });

  const { website } = parsed.data;
  const apiKey = process.env.FIRECRAWL_API_KEY;
  if (!apiKey) return NextResponse.json({ error: "FIRECRAWL_API_KEY missing" }, { status: 500 });

  if (cache.has(website)) return NextResponse.json(cache.get(website));

  const urls = [website, `${website.replace(/\/$/, "")}/blog`, `${website.replace(/\/$/, "")}/careers`, `${website.replace(/\/$/, "")}/changelog`];

  const results = (await Promise.all(urls.map((url) => scrape(url, apiKey)))).filter((item): item is NonNullable<typeof item> => Boolean(item));
  if (results.length === 0) {
    return NextResponse.json({ error: "No public pages could be scraped" }, { status: 502 });
  }

  const markdown = results.map((entry) => entry.markdown).join("\n\n");
  const bullets = pickBullets(markdown);
  const keywords = pickKeywords(markdown);
  const signals = [
    urls[2] && results.some((entry) => entry.sourceUrl.includes("careers")) ? "Careers page detected" : null,
    urls[1] && results.some((entry) => entry.sourceUrl.includes("blog")) ? "Blog content available" : null,
    urls[3] && results.some((entry) => entry.sourceUrl.includes("changelog")) ? "Changelog footprint found" : null,
    keywords.includes("enterprise") ? "Enterprise positioning language present" : "Product-led language appears across pages"
  ].filter((value): value is string => Boolean(value)).slice(0, 4);

  const enrichment: EnrichmentResult = {
    summary: bullets[0]
      ? `${bullets[0].slice(0, 180)}${bullets[0].length > 180 ? "..." : ""}`
      : `${parsed.data.companyName} publishes public web content across product and company pages.`,
    bullets: bullets.length ? bullets : ["Public web pages were scraped, but structured bullet extraction was limited."],
    keywords,
    signals,
    sources: results.map((entry) => ({
      url: entry.sourceUrl,
      timestamp: new Date().toISOString()
    }))
  };

  cache.set(website, enrichment);
  return NextResponse.json(enrichment);
}
