import { PrismaClient } from "../src/generated/prisma";

const prisma = new PrismaClient();

async function main() {
  // Basic source
  const source = await prisma.source.upsert({
    where: { url: "https://example.com/ai-feed" },
    update: {},
    create: {
      name: "Example AI Feed",
      type: "rss",
      url: "https://example.com/ai-feed",
    },
  });

  // Simple tags
  const tags = await Promise.all([
    prisma.tag.upsert({
      where: { slug: "claude" },
      update: {},
      create: { name: "Claude", slug: "claude", category: "model" },
    }),
    prisma.tag.upsert({
      where: { slug: "gemini" },
      update: {},
      create: { name: "Gemini", slug: "gemini", category: "model" },
    }),
  ]);

  // One example post
  const post = await prisma.post.upsert({
    where: { slug: "welcome-to-ai-newshub" },
    update: {},
    create: {
      title: "Welcome to AI-newshub",
      slug: "welcome-to-ai-newshub",
      summary:
        "This is your first AI-newshub post, seeded from the database. Real AI news will land here soon.",
      status: "PUBLISHED",
      sourceId: source.id,
    },
  });

  await prisma.postTag.createMany({
    data: tags.map((tag) => ({
      postId: post.id,
      tagId: tag.id,
    })),
    skipDuplicates: true,
  });
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });

