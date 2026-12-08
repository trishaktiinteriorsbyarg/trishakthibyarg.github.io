import { showDrafts } from './projects';

/**
 * Bracketed text such as "[Grade]" marks a fact the studio has not supplied yet.
 * It shows in dev and draft previews, and is left out of the published site.
 */
export const confirmed = (text: string): string =>
  showDrafts
    ? text
    : text
        .split(' · ')
        .map((part) => part.replace(/\s*\[[^\]]*\]/g, '').trim())
        .filter(Boolean)
        .join(' · ');

export const confirmedRows = <T extends { value: string }>(rows: readonly T[]): T[] =>
  rows.map((r) => ({ ...r, value: confirmed(r.value) })).filter((r) => r.value);
