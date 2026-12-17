/**
 * Scenario registry. Any file at packs/<category>/<name>.ts with a default
 * export is picked up automatically, so adding a pack needs no other change.
 */

import type { Category, Difficulty, ScenarioPack } from '../domain/types';

const modules = import.meta.glob<ScenarioPack>('./packs/*/*.ts', {
  eager: true,
  import: 'default',
});

const DIFFICULTY_ORDER: Record<Difficulty, number> = {
  Introductory: 0,
  Intermediate: 1,
  Advanced: 2,
};

export const PACKS: ScenarioPack[] = Object.values(modules).sort(
  (a, b) =>
    DIFFICULTY_ORDER[a.difficulty] - DIFFICULTY_ORDER[b.difficulty] ||
    a.title.localeCompare(b.title),
);

export const CATEGORIES: { id: Category; label: string; description: string }[] = [
  {
    id: 'compromised-account',
    label: 'Compromised account',
    description: 'Stolen sign-ins, mailbox abuse, leaked keys and administrator takeover.',
  },
  {
    id: 'lost-laptop',
    label: 'Lost laptop',
    description: 'Loss, theft, tampering and devices that never came back.',
  },
  {
    id: 'endpoint-alert',
    label: 'Suspicious endpoint alert',
    description: 'Malicious documents, ransomware behaviour, admin tools and removable media.',
  },
];

export function findPack(id: string): ScenarioPack | undefined {
  return PACKS.find((pack) => pack.id === id);
}
