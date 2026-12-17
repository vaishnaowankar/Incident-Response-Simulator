import { useCallback, useEffect, useState } from 'react';
import { sessionReducer, type SessionAction } from '../domain/session';
import type { Session } from '../domain/types';
import { isStorageAvailable, loadStore, saveStore, type Store } from '../storage/store';

/** Application state, persisted to the browser on every change. */
export function useStore() {
  const [store, setStore] = useState<Store>(loadStore);
  const [storageBlocked] = useState(() => !isStorageAvailable());

  useEffect(() => saveStore(store), [store]);

  const setFacilitator = useCallback(
    (facilitator: boolean) => setStore((s) => ({ ...s, facilitator })),
    [],
  );

  const putSession = useCallback(
    (session: Session) =>
      setStore((s) => ({ ...s, sessions: { ...s.sessions, [session.packId]: session } })),
    [],
  );

  const dispatch = useCallback(
    (packId: string, action: SessionAction) =>
      setStore((s) => {
        const session = s.sessions[packId];
        if (!session) return s;
        return { ...s, sessions: { ...s.sessions, [packId]: sessionReducer(session, action) } };
      }),
    [],
  );

  const resetSession = useCallback(
    (packId: string) =>
      setStore((s) => {
        const sessions = { ...s.sessions };
        delete sessions[packId];
        return { ...s, sessions };
      }),
    [],
  );

  const resetAll = useCallback(() => setStore((s) => ({ ...s, sessions: {} })), []);

  return { store, storageBlocked, setFacilitator, putSession, dispatch, resetSession, resetAll };
}

export type StoreApi = ReturnType<typeof useStore>;
