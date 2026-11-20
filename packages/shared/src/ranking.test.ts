import { describe, expect, it } from 'vitest';
import {
  answer,
  compareRankKeys,
  isFinished,
  nextOpponentIndex,
  rankKeyAt,
  replayInsertion,
  sequentialRankKeys,
  StaleRankingError,
  startInsertion,
} from './ranking.js';
import { normalizeQuery } from './schemas.js';

/** Simula a un usuario cuyo gusto real es `truth` (índice menor = mejor). */
function rankWith(list: string[], subject: string, truth: string[]) {
  let s = startInsertion(list.length);
  const comparisons = [];
  while (!isFinished(s)) {
    const opponentId = list[nextOpponentIndex(s)!]!;
    const subjectWon = truth.indexOf(subject) < truth.indexOf(opponentId);
    comparisons.push({ opponentId, subjectWon });
    s = answer(s, subjectWon);
  }
  return { index: s.lo, comparisons };
}

describe('inserción binaria', () => {
  it('inserta en lista vacía sin preguntas', () => {
    expect(rankWith([], 'x', ['x'])).toEqual({ index: 0, comparisons: [] });
  });

  it('encuentra la posición correcta en todas las posiciones posibles', () => {
    const truth = Array.from({ length: 20 }, (_, i) => `p${i}`);
    for (const subject of truth) {
      const list = truth.filter((id) => id !== subject);
      const { index, comparisons } = rankWith(list, subject, truth);
      expect(index).toBe(truth.indexOf(subject));
      expect(comparisons.length).toBeLessThanOrEqual(Math.ceil(Math.log2(list.length + 1)));
      expect(replayInsertion(list, comparisons)).toBe(index);
    }
  });

  it('rechaza comparaciones contra una lista que cambió', () => {
    const list = ['a', 'b', 'c', 'd'];
    const { comparisons } = rankWith(list, 'x', ['a', 'x', 'b', 'c', 'd']);
    expect(() => replayInsertion(['a', 'b', 'z', 'c', 'd'], comparisons)).toThrow(StaleRankingError);
  });

  it('rechaza respuestas incompletas', () => {
    expect(() => replayInsertion(['a', 'b', 'c'], [])).toThrow(StaleRankingError);
  });

  it('answer falla si la sesión terminó', () => {
    expect(() => answer(startInsertion(0), true)).toThrow();
  });
});

describe('claves fraccionales', () => {
  it('genera una clave entre los vecinos en cualquier posición', () => {
    const keys = sequentialRankKeys(5);
    for (let i = 0; i <= keys.length; i++) {
      const next = [...keys];
      next.splice(i, 0, rankKeyAt(keys, i));
      expect([...next].sort(compareRankKeys)).toEqual(next);
    }
  });
});

describe('normalizeQuery', () => {
  it('unifica mayúsculas, acentos y espacios', () => {
    expect(normalizeQuery('  Café   SOHO ')).toBe('cafe soho');
  });
});
