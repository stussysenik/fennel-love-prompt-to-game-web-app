/**
 * Fennel & Love — catalog access.
 *
 * Imports the data module directly so it's reliable during SSR (inject can be
 * flaky across prerender boundaries). Presentational components read from
 * inject; pages and logic composables use this as the source of truth.
 */
import { gameCatalog, gameTaxonomy, gameTemplates } from '~/data/games'

export function useCatalog() {
  return {
    taxonomy: gameTaxonomy,
    games: gameCatalog,
    templates: gameTemplates,
  }
}
