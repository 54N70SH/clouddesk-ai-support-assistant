
import { describe, it, expect } from 'vitest';
import { supportTools } from '../supportTools';

describe('CloudDesk Support Knowledge Base', () => {
  async function searchArticles(query: string) {
    const result = await supportTools.callTool(
      'search_help_articles',
      { query },
    );

    return JSON.parse(result as string);
  }

  it('finds the password reset article', async () => {
    const result = await searchArticles('How do I reset my password?');

    expect(result.articles.some(
      (article: { id: string }) => article.id === 'KB001',
    )).toBe(true);
  });

  it('finds the invoice history article', async () => {
    const result = await searchArticles('Where can I find my invoice history?');

    expect(result.articles.some(
      (article: { id: string }) => article.id === 'KB004',
    )).toBe(true);
  });

  it('finds the login troubleshooting article', async () => {
    const result = await searchArticles('I cannot log in to my account');

    expect(result.articles.some(
      (article: { id: string }) => article.id === 'KB005',
    )).toBe(true);
  });

  it('finds the subscription plans article', async () => {
    const result = await searchArticles('What subscription plans are available?');

    expect(result.articles.some(
      (article: { id: string }) => article.id === 'KB003',
    )).toBe(true);
  });

  it('returns zero results for an unrelated query', async () => {
    const result = await searchArticles('volcano photography');

    expect(result.resultCount).toBe(0);
    expect(result.articles).toHaveLength(0);
  });

  it('rejects an empty search query', async () => {
    const result = await supportTools.callTool(
      'search_help_articles',
      { query: '' },
    );

    expect(typeof result).toBe('string');
    expect(result).toContain('at least two characters');
  });

  it('rejects an unknown tool name', async () => {
    const result = await supportTools.callTool(
      'unknown_tool',
      { query: 'password reset' },
    );

    expect(typeof result).toBe('string');
    expect(result).toContain('Unknown support tool');
  });
});
