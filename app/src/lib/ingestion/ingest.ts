import Parser from "rss-parser";
import { prisma } from "../prisma";
import { AI_SOURCES } from "./sources";

const parser = new Parser();

export async function ingestOnce() {
  for (const config of AI_SOURCES) {
    if (config.type !== "rss") continue;

    const source = await prisma.source.upsert({
      where: { url: config.url },
      update: { name: config.name, type: config.type },
      create: {
        name: config.name,
        type: config.type,
        url: config.url,
      },
    });

    const feed = await parser.parseURL(config.url);

    for (const item of feed.items ?? []) {
      if (!item.link || !item.title) continue;

      const externalId = item.guid ?? item.link;

      const existing = await prisma.rawItem.findFirst({
        where: {
          sourceId: source.id,
          externalId,
        },
      });

      if (existing) continue;

      const raw = await prisma.rawItem.create({
        data: {
          sourceId: source.id,
          externalId,
          title: item.title,
          url: item.link,
          rawContent: item.contentSnippet ?? item.content ?? null,
          publishedAt: item.isoDate ? new Date(item.isoDate) : null,
        },
      });

      // Very simple "summary": reuse the snippet or truncate title.
      const summary =
        item.contentSnippet ??
        (raw.title.length > 180
          ? `${raw.title.slice(0, 177)}...`
          : raw.title);

      await prisma.post.create({
        data: {
          title: raw.title,
          slug: `${source.name
            .toLowerCase()
            .replace(/\s+/g, "-")}-${externalId}`.slice(0, 120),
          summary,
          status: "PUBLISHED",
          sourceId: source.id,
          rawItemId: raw.id,
        },
      });
    }
  }
}

