export type SourceConfig = {
  name: string;
  type: "rss";
  url: string;
};

// Initial AI-related feeds to ingest. You can expand this list.
export const AI_SOURCES: SourceConfig[] = [
  {
    name: "Anthropic Blog",
    type: "rss",
    url: "https://www.anthropic.com/news.xml",
  },
  {
    name: "Google DeepMind",
    type: "rss",
    url: "https://deepmind.google/rss.xml",
  },
];

