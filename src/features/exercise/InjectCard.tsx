import type { Inject } from '../../domain/types';

export function InjectCard({ inject }: { inject: Inject }) {
  return (
    <article className="inject" aria-label="New information">
      <header className="inject__meta">
        <time>{inject.time}</time>
        <span>{inject.channel}</span>
        <span>From: {inject.from}</span>
      </header>
      <p>{inject.message}</p>
    </article>
  );
}
