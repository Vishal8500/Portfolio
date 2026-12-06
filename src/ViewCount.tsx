import { useEffect, useState } from 'react';
import { Eye } from 'lucide-react';

const liveSite = 'https://vishal8500.github.io';
const counter = 'https://countapi.mileshilliard.com/api/v1/';
const key = 'vishal8500-github-io-portfolio-page-views';
const formatter = new Intl.NumberFormat();
let recordedView: Promise<number> | undefined;

async function fetchCount(action: 'hit' | 'get') {
  const response = await fetch(counter + action + '/' + key, {
    cache: 'no-store',
    referrerPolicy: 'no-referrer',
    signal: AbortSignal.timeout(8000),
  });
  if (!response.ok) throw new Error('View count unavailable');
  const { value } = await response.json();
  const count = typeof value === 'string' && /^\d+$/.test(value) ? Number(value) : value;
  if (!Number.isSafeInteger(count) || count < 0) throw new Error('Invalid view count');
  return count as number;
}

export function ViewCount() {
  const [count, setCount] = useState<number>();
  const [unavailable, setUnavailable] = useState(false);
  const enabled = window.location.origin === liveSite;

  useEffect(() => {
    if (!enabled) return;
    let disposed = false;
    let pending = false;
    // A full page load gets a new module instance. Route changes share this hit.
    const initial = recordedView ??= fetchCount('hit');
    const update = async (request: () => Promise<number>) => {
      if (pending || disposed) return;
      pending = true;
      try {
        const value = await request();
        if (!disposed) {
          setCount(previous => Math.max(previous ?? value, value));
          setUnavailable(false);
        }
      } catch {
        if (!disposed) setUnavailable(true);
      } finally {
        pending = false;
      }
    };
    const refresh = () => {
      if (document.visibilityState === 'visible') void update(() => fetchCount('get'));
    };
    void update(() => initial);
    const timer = window.setInterval(refresh, 15000);
    document.addEventListener('visibilitychange', refresh);
    return () => {
      disposed = true;
      window.clearInterval(timer);
      document.removeEventListener('visibilitychange', refresh);
    };
  }, [enabled]);

  if (!enabled) return null;
  return <span className="footer-views">
    <Eye size={15} aria-hidden="true"/>
    {count === undefined
      ? <span>{unavailable ? 'Views unavailable' : 'Loading views…'}</span>
      : <span><strong>{formatter.format(count)}</strong> {count === 1 ? 'page view' : 'page views'}</span>}
  </span>;
}
