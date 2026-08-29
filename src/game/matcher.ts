import type { GameItem } from './types';

export function normalizeAnswer(value: string) {
  return value
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLowerCase()
    .replace(/&/g, ' and ')
    .replace(/\bst\b/g, ' saint ')
    .replace(/\b(the|a|an|city of|republic of|kingdom of|state of)\b/g, ' ')
    .replace(/[^a-z0-9]+/g, ' ')
    .trim()
    .replace(/\s+/g, ' ');
}

export function answerTokens(item: GameItem) {
  const tokens = [item.answer, ...(item.aliases ?? [])].map(normalizeAnswer).filter(Boolean);
  for (const token of [...tokens]) {
    const withoutTrailingYear = token.replace(/\s+(19|20)\d{2}$/, '').trim();
    if (withoutTrailingYear && withoutTrailingYear !== token && /\D/.test(withoutTrailingYear)) {
      tokens.push(withoutTrailingYear);
    }
    const compact = token.replace(/\s+/g, '');
    if (compact && compact !== token && compact.length > 2) {
      tokens.push(compact);
    }
  }
  return [...new Set(tokens)];
}

export function buildAnswerIndex(items: GameItem[]) {
  const index = new Map<string, GameItem>();

  for (const item of items) {
    for (const token of answerTokens({ ...item, aliases: [] })) {
      index.set(token, item);
    }
  }

  for (const item of items) {
    for (const token of answerTokens({ ...item, answer: '', aliases: item.aliases ?? [] })) {
      if (!index.has(token)) {
        index.set(token, item);
      }
    }
  }

  return index;
}

export function matchesItem(input: string, item: GameItem) {
  const normalized = normalizeAnswer(input);
  const compact = normalized.replace(/\s+/g, '');
  const candidates = compact && compact !== normalized && compact.length > 2 ? [normalized, compact] : [normalized];
  return normalized.length > 0 && candidates.some((candidate) => answerTokens(item).includes(candidate));
}

export function findMatchingItem(input: string, items: GameItem[]) {
  return items.find((item) => matchesItem(input, item));
}

export function shuffleItems<T>(items: T[]) {
  const copy = [...items];
  for (let index = copy.length - 1; index > 0; index -= 1) {
    const swapIndex = Math.floor(Math.random() * (index + 1));
    [copy[index], copy[swapIndex]] = [copy[swapIndex], copy[index]];
  }
  return copy;
}
