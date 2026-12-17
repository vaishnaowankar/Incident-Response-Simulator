/**
 * Browser persistence. Everything stays in localStorage on the user's device;
 * nothing is sent anywhere. Saved data that no longer matches a scenario pack
 * is dropped rather than shown half-broken.
 */

import { findPack } from '../content';
import type { Session } from '../domain/types';

const STORAGE_KEY = 'ir-tabletop:v1';

export interface Store {
  facilitator: boolean;
  sessions: Record<string, Session>;
}

export const EMPTY_STORE: Store = { facilitator: false, sessions: {} };

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === 'object' && value !== null && !Array.isArray(value);
}

export function isValidSession(value: unknown): value is Session {
  if (!isRecord(value) || typeof value.packId !== 'string') return false;
  const pack = findPack(value.packId);
  const { decisions, observations, stageIndex, reopened } = value;
  if (!pack || !isRecord(decisions) || !isRecord(observations) || !Array.isArray(reopened)) {
    return false;
  }
  if (typeof value.reflection !== 'string' || typeof value.participant !== 'string') return false;
  if (typeof stageIndex !== 'number' || !pack.stages[stageIndex]) return false;

  return Object.entries(decisions).every(([stageId, decision]) => {
    const stage = pack.stages.find((s) => s.id === stageId);
    return (
      isRecord(decision) &&
      typeof decision.rationale === 'string' &&
      stage?.options.some((o) => o.id === decision.optionId) === true
    );
  });
}

export function parseStore(raw: string | null): Store {
  if (!raw) return EMPTY_STORE;
  try {
    const data: unknown = JSON.parse(raw);
    if (!isRecord(data) || !isRecord(data.sessions)) return EMPTY_STORE;
    const sessions = Object.fromEntries(
      Object.values(data.sessions)
        .filter(isValidSession)
        .map((session) => [session.packId, session]),
    );
    return { facilitator: data.facilitator === true, sessions };
  } catch {
    return EMPTY_STORE;
  }
}

export function loadStore(): Store {
  try {
    return parseStore(localStorage.getItem(STORAGE_KEY));
  } catch {
    // Storage can be blocked by browser privacy settings.
    return EMPTY_STORE;
  }
}

export function saveStore(store: Store): void {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(store));
  } catch {
    // The app stays usable; isStorageAvailable() drives the warning.
  }
}

export function isStorageAvailable(): boolean {
  try {
    const probe = `${STORAGE_KEY}:probe`;
    localStorage.setItem(probe, '1');
    localStorage.removeItem(probe);
    return true;
  } catch {
    return false;
  }
}
