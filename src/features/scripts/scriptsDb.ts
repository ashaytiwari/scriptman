import { Dexie, type EntityTable } from 'dexie'

import type { Script } from './scriptsTypes'

export const scriptsDb = new Dexie('scriptman') as Dexie & {
  scripts: EntityTable<Script, 'id'>
}

// Indexed fields only; other fields are stored but not indexed.
// When the schema changes, add a new version instead of editing this one.
scriptsDb.version(1).stores({
  scripts: 'id, title, updatedAt',
})
