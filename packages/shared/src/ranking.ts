import { generateKeyBetween } from 'fractional-indexing';
import type { ComparisonInput } from './schemas.js';

/**
 * Inserción binaria por comparación head-to-head.
 *
 * La lista va de mejor (índice 0) a peor. Para insertar un lugar nuevo se le
 * compara contra el elemento del medio del rango [lo, hi): si gana, el hueco
 * está arriba (hi = mid); si pierde, abajo (lo = mid + 1). Termina cuando
 * lo === hi, con ~log2(n) preguntas.
 */
export interface InsertionSession {
  lo: number;
  hi: number;
}

export function startInsertion(rankedCount: number): InsertionSession {
  return { lo: 0, hi: rankedCount };
}

export function isFinished(session: InsertionSession): boolean {
  return session.lo >= session.hi;
}

/** Índice del oponente para la siguiente pregunta, o null si ya terminó. */
export function nextOpponentIndex(session: InsertionSession): number | null {
  if (isFinished(session)) return null;
  return Math.floor((session.lo + session.hi) / 2);
}

export function answer(session: InsertionSession, subjectWon: boolean): InsertionSession {
  const mid = nextOpponentIndex(session);
  if (mid === null) throw new Error('La inserción ya terminó');
  return subjectWon ? { lo: session.lo, hi: mid } : { lo: mid + 1, hi: session.hi };
}

export class StaleRankingError extends Error {
  constructor() {
    super('La lista cambió durante la comparación');
  }
}

/**
 * Repite las comparaciones contra la lista actual y devuelve el índice final.
 * Lanza StaleRankingError si los oponentes no coinciden con el camino de la
 * búsqueda binaria (la lista cambió en otro dispositivo) o si faltan respuestas.
 */
export function replayInsertion(rankedIds: readonly string[], comparisons: readonly ComparisonInput[]): number {
  let session = startInsertion(rankedIds.length);
  for (const c of comparisons) {
    const mid = nextOpponentIndex(session);
    if (mid === null || rankedIds[mid] !== c.opponentId) throw new StaleRankingError();
    session = answer(session, c.subjectWon);
  }
  if (!isFinished(session)) throw new StaleRankingError();
  return session.lo;
}

/** Clave fraccional para insertar en `index` dentro de la lista de claves ordenada. */
export function rankKeyAt(sortedKeys: readonly string[], index: number): string {
  const before = index > 0 ? (sortedKeys[index - 1] ?? null) : null;
  const after = index < sortedKeys.length ? (sortedKeys[index] ?? null) : null;
  return generateKeyBetween(before, after);
}

/** Claves consecutivas para una lista completa (seed / importación). */
export function sequentialRankKeys(count: number): string[] {
  const keys: string[] = [];
  let prev: string | null = null;
  for (let i = 0; i < count; i++) {
    prev = generateKeyBetween(prev, null);
    keys.push(prev);
  }
  return keys;
}

/** Ordena por clave fraccional (comparación binaria, no por locale). */
export function compareRankKeys(a: string, b: string): number {
  return a < b ? -1 : a > b ? 1 : 0;
}
