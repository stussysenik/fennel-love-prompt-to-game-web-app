/**
 * Fennel & Love — design-system plugin.
 *
 * Exposes the design tokens + game-type taxonomy as an injectable, typed API
 * so any component can reach consistent values without re-importing constants.
 * Also seeds the reactive game catalog used by the store + demo.
 */
import { gameCatalog, gameTemplates, gameTaxonomy } from '../data/games'

export interface DesignTokens {
  palette: {
    surfaces: string[]
    fennel: string[]
    love: string[]
    branches: Record<string, string>
  }
  typeScale: string[]
}

export default defineNuxtPlugin(() => {
  const tokens: DesignTokens = {
    palette: {
      surfaces: ['cream-50', 'cream-100', 'cream-200', 'cream-300'],
      fennel: ['fennel-100', 'fennel-300', 'fennel-500', 'fennel-600', 'fennel-700'],
      love: ['love-100', 'love-400', 'love-500', 'love-600'],
      branches: {
        puzzle: '#7C6DAF',
        arcade: '#3B82C4',
        tactics: '#D98C3F',
        narrative: '#4C7A4F',
        sandbox: '#C7523C',
      },
    },
    typeScale: ['display', 'h1', 'h2', 'h3', 'lead', 'body', 'small', 'micro'],
  }

  return {
    provide: {
      ds: tokens,
      taxonomy: gameTaxonomy,
      catalog: gameCatalog,
      templates: gameTemplates,
    },
  }
})
