import { useEffect, useState } from 'react';
import { subscribe } from './store.js';

/**
 * useStoreSnapshot — re-runs `selector()` whenever the store changes.
 *
 * It's a poor man's useSyncExternalStore. The selector should be a function
 * that reads from the store (e.g. `() => getProducts()`); the hook returns
 * its current value and forces a re-render on each write.
 */
export default function useStoreSnapshot(selector) {
  const [snapshot, setSnapshot] = useState(selector);

  useEffect(() => {
    const unsub = subscribe(() => setSnapshot(selector()));
    return unsub;
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return snapshot;
}
