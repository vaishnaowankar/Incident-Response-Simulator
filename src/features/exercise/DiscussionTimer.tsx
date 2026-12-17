import { useEffect, useState } from 'react';

const DEFAULT_SECONDS = 5 * 60;

export function DiscussionTimer() {
  const [endsAt, setEndsAt] = useState<number | null>(null);
  const [remaining, setRemaining] = useState(DEFAULT_SECONDS);

  useEffect(() => {
    if (endsAt === null) return;
    // Count down from a deadline so background-tab throttling cannot drift it.
    const id = window.setInterval(() => {
      const left = Math.max(0, Math.round((endsAt - Date.now()) / 1000));
      setRemaining(left);
      if (left === 0) setEndsAt(null);
    }, 250);
    return () => window.clearInterval(id);
  }, [endsAt]);

  const running = endsAt !== null;
  const toggle = () => {
    if (running) return setEndsAt(null);
    const seconds = remaining || DEFAULT_SECONDS;
    setRemaining(seconds);
    setEndsAt(Date.now() + seconds * 1000);
  };
  const reset = () => {
    setEndsAt(null);
    setRemaining(DEFAULT_SECONDS);
  };

  const clock = `${Math.floor(remaining / 60)}:${String(remaining % 60).padStart(2, '0')}`;

  return (
    <div className="timer">
      <span role="timer" className="timer__clock">
        {remaining === 0 ? 'Time' : clock}
      </span>
      <button type="button" className="button button--small" onClick={toggle}>
        {running ? 'Pause' : 'Start'}
      </button>
      <button type="button" className="button button--small button--quiet" onClick={reset}>
        Reset
      </button>
    </div>
  );
}
