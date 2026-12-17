/**
 * Editorial rules for page metadata. These only report problems; they never rewrite or truncate copy,
 * so every page keeps full editorial control over its own title and description.
 */

/** Bing Webmaster Tools flags descriptions outside 25–160 characters. */
export const DESCRIPTION_MIN = 25
export const DESCRIPTION_MAX = 160
/** Preferred editorial range. Falling outside it is a warning, not an error. */
export const DESCRIPTION_PREFERRED_MIN = 140
export const DESCRIPTION_PREFERRED_MAX = 155
/** Titles longer than this are usually cut off in search results. */
export const TITLE_MAX = 60

export type MetadataIssue = { level: 'error' | 'warning'; field: 'title' | 'description'; message: string }

export function checkDescription(description: string | null | undefined): MetadataIssue[] {
  const text = description?.trim() ?? ''
  if (!text) return [{ level: 'error', field: 'description', message: 'missing description' }]
  const n = text.length
  if (n < DESCRIPTION_MIN || n > DESCRIPTION_MAX) {
    return [{ level: 'error', field: 'description', message: `description is ${n} characters (allowed ${DESCRIPTION_MIN}–${DESCRIPTION_MAX})` }]
  }
  if (n < DESCRIPTION_PREFERRED_MIN || n > DESCRIPTION_PREFERRED_MAX) {
    return [{ level: 'warning', field: 'description', message: `description is ${n} characters (preferred ${DESCRIPTION_PREFERRED_MIN}–${DESCRIPTION_PREFERRED_MAX})` }]
  }
  return []
}

export function checkTitle(title: string | null | undefined): MetadataIssue[] {
  const text = title?.trim() ?? ''
  if (!text) return [{ level: 'error', field: 'title', message: 'missing title' }]
  if (text.length > TITLE_MAX) {
    return [{ level: 'warning', field: 'title', message: `title is ${text.length} characters (recommended ${TITLE_MAX} or fewer)` }]
  }
  return []
}

/** Groups entries that share the same value. Returns only values used by more than one key. */
export function findDuplicates(entries: { key: string; value: string | null | undefined }[]): Map<string, string[]> {
  const byValue = new Map<string, string[]>()
  for (const { key, value } of entries) {
    const normalized = value?.trim().toLowerCase()
    if (!normalized) continue
    byValue.set(normalized, [...(byValue.get(normalized) ?? []), key])
  }
  return new Map([...byValue].filter(([, keys]) => keys.length > 1))
}
