import { scriptsDb } from './scriptsDb'
import type { Script } from './scriptsTypes'

export async function createScript(title: string, content: string): Promise<Script> {
  const now = Date.now()

  const script: Script = {
    id: crypto.randomUUID(),
    title,
    content,
    createdAt: now,
    updatedAt: now,
  }

  await scriptsDb.scripts.add(script)

  return script
}

export async function updateScript(
  id: string,
  changes: Partial<Pick<Script, 'title' | 'content'>>,
): Promise<void> {
  await scriptsDb.scripts.update(id, { ...changes, updatedAt: Date.now() })
}

export async function deleteScript(id: string): Promise<void> {
  await scriptsDb.scripts.delete(id)
}

export function getScript(id: string): Promise<Script | undefined> {
  return scriptsDb.scripts.get(id)
}

// Newest first
export function listScripts(): Promise<Script[]> {
  return scriptsDb.scripts.orderBy('updatedAt').reverse().toArray()
}
