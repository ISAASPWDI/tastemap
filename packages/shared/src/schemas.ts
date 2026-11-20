import { z } from 'zod';

export const placeStatusSchema = z.enum(['BEEN', 'WANT_TO_TRY']);
export type PlaceStatus = z.infer<typeof placeStatusSchema>;

export const placeProviderSchema = z.enum(['osm', 'manual']);
export type PlaceProvider = z.infer<typeof placeProviderSchema>;

/** Datos de un restaurante del catálogo (compartido entre usuarios). */
export const placeSchema = z.object({
  provider: placeProviderSchema,
  externalId: z.string().max(120).nullable(),
  name: z.string().trim().min(1).max(120),
  cuisine: z.string().trim().max(40).nullable(),
  neighbourhood: z.string().trim().max(80).nullable(),
  city: z.string().trim().max(80).nullable(),
  lat: z.number().min(-90).max(90),
  lng: z.number().min(-180).max(180),
  priceLevel: z.number().int().min(1).max(4).nullable(),
  logoUrl: z.url({ protocol: /^https$/ }).max(500).nullable(),
});
export type PlaceInput = z.infer<typeof placeSchema>;

export const placeSearchResultSchema = placeSchema.extend({
  address: z.string().nullable(),
});
export type PlaceSearchResult = z.infer<typeof placeSearchResultSchema>;

/** Un lugar dentro de la biblioteca de un usuario. */
export interface LibraryEntry {
  id: string;
  status: PlaceStatus;
  /** Clave de orden fraccional; null = sin clasificar (o "want to try"). */
  rankKey: string | null;
  visitCount: number;
  notes: string | null;
  createdAt: string;
  place: PlaceInput & { id: string };
}

export const addEntrySchema = z.object({
  place: placeSchema,
  status: placeStatusSchema,
  visitCount: z.number().int().min(0).max(999).default(0),
  notes: z.string().max(1000).nullable().default(null),
});
export type AddEntryInput = z.infer<typeof addEntrySchema>;

export const updateEntrySchema = z
  .object({
    status: placeStatusSchema,
    visitCount: z.number().int().min(0).max(999),
    notes: z.string().max(1000).nullable(),
  })
  .partial()
  .refine((v) => Object.keys(v).length > 0, 'Sin cambios');
export type UpdateEntryInput = z.infer<typeof updateEntrySchema>;

export const comparisonSchema = z.object({
  opponentId: z.string().min(1),
  /** true si el lugar que se inserta le gana al oponente. */
  subjectWon: z.boolean(),
});
export type ComparisonInput = z.infer<typeof comparisonSchema>;

export const insertRankingSchema = z.object({
  entryId: z.string().min(1),
  comparisons: z.array(comparisonSchema).max(32),
});
export type InsertRankingInput = z.infer<typeof insertRankingSchema>;

/** Importación de la biblioteca de invitado al iniciar sesión. */
export const importLibrarySchema = z.object({
  entries: z
    .array(
      z.object({
        place: placeSchema,
        status: placeStatusSchema,
        visitCount: z.number().int().min(0).max(999),
        notes: z.string().max(1000).nullable(),
        ranked: z.boolean(),
      }),
    )
    .max(1000),
});
export type ImportLibraryInput = z.infer<typeof importLibrarySchema>;

export const credentialsSchema = z.object({
  email: z.email().max(254).transform((e) => e.toLowerCase()),
  password: z.string().min(8).max(128),
});
export type CredentialsInput = z.infer<typeof credentialsSchema>;

export const registerSchema = credentialsSchema.extend({
  name: z.string().trim().min(1).max(80),
});
export type RegisterInput = z.infer<typeof registerSchema>;

export interface PublicUser {
  id: string;
  email: string;
  name: string;
}

export interface AuthResponse {
  accessToken: string;
  user: PublicUser;
}

export const placeSearchQuerySchema = z.object({
  q: z.string().trim().min(3).max(80),
  lat: z.coerce.number().min(-90).max(90).optional(),
  lng: z.coerce.number().min(-180).max(180).optional(),
});
export type PlaceSearchQuery = z.infer<typeof placeSearchQuerySchema>;

/** Normaliza un término de búsqueda: la misma consulta → la misma clave de caché. */
export function normalizeQuery(q: string): string {
  return q.trim().toLowerCase().normalize('NFKD').replace(/\p{M}/gu, '').replace(/\s+/g, ' ');
}
