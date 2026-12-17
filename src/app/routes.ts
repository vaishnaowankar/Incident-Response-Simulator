/** Minimal hash routing, so the app works on any static host without rewrites. */

import { useEffect, useState } from 'react';

export type Route =
  | { name: 'library' }
  | { name: 'rubric' }
  | { name: 'briefing' | 'exercise' | 'report'; packId: string };

const SEGMENTS = { pack: 'briefing', run: 'exercise', report: 'report' } as const;

export function parseRoute(hash: string): Route {
  const [segment = '', id = ''] = hash.replace(/^#\/?/, '').split('/');
  if (segment === 'rubric') return { name: 'rubric' };
  if (segment in SEGMENTS && id) {
    return { name: SEGMENTS[segment as keyof typeof SEGMENTS], packId: id };
  }
  return { name: 'library' };
}

export const paths = {
  library: '#/',
  rubric: '#/rubric',
  briefing: (id: string) => `#/pack/${id}`,
  exercise: (id: string) => `#/run/${id}`,
  report: (id: string) => `#/report/${id}`,
};

export function navigate(path: string): void {
  window.location.hash = path;
}

export function useRoute(): Route {
  const [hash, setHash] = useState(window.location.hash);
  useEffect(() => {
    const onChange = () => {
      setHash(window.location.hash);
      window.scrollTo(0, 0);
    };
    window.addEventListener('hashchange', onChange);
    return () => window.removeEventListener('hashchange', onChange);
  }, []);
  return parseRoute(hash);
}
