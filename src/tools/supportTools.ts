import { toolError } from '@tensorpass/aiconnect';
import type { ToolSource, ToolDefinition } from '@tensorpass/aiconnect';
import { helpArticles } from '../data/knowledgeBase';

const SEARCH_HELP_ARTICLES = 'search_help_articles';

const STOP_WORDS = new Set([
  'a', 'an', 'the', 'is', 'are', 'was', 'were',
  'i', 'me', 'my', 'we', 'our', 'you', 'your',
  'to', 'for', 'of', 'in', 'on', 'at', 'and',
  'or', 'but', 'do', 'does', 'did', 'can',
  'could', 'would', 'should', 'what', 'how',
  'where', 'when', 'why', 'please', 'help',
  'with', 'it', 'this', 'that', 'have',
]);

function normalizeQuery(query: string): string[] {
  const normalized = query
    .toLowerCase()
    .replace(/\b(log|sign)\s+in\b/g, 'login')
    .replace(/[^a-z0-9\s]/g, ' ');

  return [...new Set(
    normalized
      .split(/\s+/)
      .filter((term) => term.length > 1 && !STOP_WORDS.has(term)),
  )];
}

const supportToolDefinitions: ToolDefinition[] = [
  {
    name: SEARCH_HELP_ARTICLES,
    title: 'Search CloudDesk Help Centre',
    description:
      'Search the CloudDesk support knowledge base for relevant help articles. Use this before answering questions about accounts, passwords, subscriptions, invoices or technical problems.',
    annotations: {
      readOnlyHint: true,
      destructiveHint: false,
      openWorldHint: false,
    },
    inputSchema: {
      type: 'object',
      properties: {
        query: {
          type: 'string',
          description: 'The customer question or search terms.',
        },
      },
      required: ['query'],
      additionalProperties: false,
    },
  },
];

export const supportTools: ToolSource = {
  listTools: async () => supportToolDefinitions,

  async callTool(name, args) {
    if (name !== SEARCH_HELP_ARTICLES) {
      return toolError(`Unknown support tool: ${name}`);
    }

    const query = args.query;

    if (typeof query !== 'string' || query.trim().length < 2) {
      return toolError('Please provide a search query of at least two characters.');
    }

    const terms = normalizeQuery(query);

    if (terms.length === 0) {
      return toolError('Please provide more specific search terms.');
    }

    const matches = helpArticles
      .map((article) => {
        const title = article.title.toLowerCase();
        const category = article.category.toLowerCase();
        const tags = article.tags.map((tag) => tag.toLowerCase());
        const content = article.content.toLowerCase();

        const score = terms.reduce((total, term) => {
          if (title.includes(term)) return total + 5;
          if (tags.some((tag) => tag.includes(term))) return total + 4;
          if (category.includes(term)) return total + 2;
          if (content.includes(term)) return total + 1;
          return total;
        }, 0);

        return { article, score };
      })
      .filter((item) => item.score > 0)
      .sort((a, b) => b.score - a.score)
      .slice(0, 3);

    return JSON.stringify({
      query,
      resultCount: matches.length,
      articles: matches.map(({ article, score }) => ({
        ...article,
        relevanceScore: score,
      })),
      message:
        matches.length === 0
          ? 'No matching help articles were found. Please contact the CloudDesk support team.'
          : undefined,
    });
  },
};
