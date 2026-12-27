import { useEffect, useState } from 'react';

const COUNTED_KEY = 'jrmsu_id_maker_device_counted_v1';
const CACHE_KEY = 'jrmsu_id_maker_device_count_cache_v1';

const PROVIDERS = [
  {
    hit: 'https://abacus.jasoncameron.dev/hit/bsiscourse-jrmsu-id-maker/unique-devices',
    get: 'https://abacus.jasoncameron.dev/get/bsiscourse-jrmsu-id-maker/unique-devices'
  },
  {
    hit: 'https://countapi.mileshilliard.com/api/v1/hit/bsiscourse-jrmsu-id-maker-unique-devices',
    get: 'https://countapi.mileshilliard.com/api/v1/get/bsiscourse-jrmsu-id-maker-unique-devices'
  }
];

let sharedRequest = null;

export const resetDeviceVisitsStateForTest = () => {
  sharedRequest = null;
};

const readStorage = key => {
  try {
    return typeof localStorage !== 'undefined' ? localStorage.getItem(key) : null;
  } catch {
    return null;
  }
};

const writeStorage = (key, value) => {
  try {
    if (typeof localStorage !== 'undefined') localStorage.setItem(key, String(value));
  } catch {
    // Ignore storage quota/privacy mode errors
  }
};

const fetchCounterValue = async url => {
  const response = await fetch(url, { method: 'GET', cache: 'no-store' });
  if (!response.ok) throw new Error(`HTTP ${response.status}`);
  const payload = await response.json();
  const num = Number(payload?.value);
  if (!Number.isFinite(num) || num < 0) throw new Error('Invalid counter payload');
  return num;
};

const resolveDeviceVisits = async () => {
  const alreadyCounted = readStorage(COUNTED_KEY) === '1';
  const action = alreadyCounted ? 'get' : 'hit';

  for (const provider of PROVIDERS) {
    try {
      const value = await fetchCounterValue(provider[action]);
      if (!alreadyCounted) writeStorage(COUNTED_KEY, '1');
      writeStorage(CACHE_KEY, value);
      return value;
    } catch {
      // If a brand-new counter hasn't been initialized yet on /get/, try /hit/ once
      if (action === 'get') {
        try {
          const seeded = await fetchCounterValue(provider.hit);
          writeStorage(CACHE_KEY, seeded);
          return seeded;
        } catch {
          // Try next provider
        }
      }
    }
  }

  const cached = Number(readStorage(CACHE_KEY));
  return Number.isFinite(cached) && cached > 0 ? cached : null;
};

export const useDeviceVisits = () => {
  const initialCached = (() => {
    const n = Number(readStorage(CACHE_KEY));
    return Number.isFinite(n) && n > 0 ? n : null;
  })();

  const [count, setCount] = useState(initialCached);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let active = true;
    if (typeof fetch !== 'function') {
      setLoading(false);
      return undefined;
    }

    if (!sharedRequest) {
      sharedRequest = resolveDeviceVisits();
    }

    sharedRequest.then(value => {
      if (!active) return;
      if (value !== null) setCount(value);
      setLoading(false);
    });

    return () => {
      active = false;
    };
  }, []);

  return { count, loading };
};
