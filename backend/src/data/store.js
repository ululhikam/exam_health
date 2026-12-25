/**
 * In-memory store untuk pengembangan lokal.
 * Siap diganti dengan database (PostgreSQL / MySQL / Supabase) di production.
 */
export const db = {
  questionsByModule: {},
  participants: [],
}
