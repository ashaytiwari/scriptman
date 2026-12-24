import { useLiveQuery } from 'dexie-react-hooks'

import { getScript, listScripts } from './scriptsRepository'

// All saved scripts, newest first. Updates automatically when scripts change.
// Returns undefined while loading.
export function useScripts() {
  return useLiveQuery(listScripts, [])
}

// One script by id. Returns undefined while loading or if it doesn't exist.
export function useScript(id: string | undefined) {
  return useLiveQuery(() => (id ? getScript(id) : undefined), [id])
}
