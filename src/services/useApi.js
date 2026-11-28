import { useEffect, useState } from 'react';
import { useLanguage } from '../app/language.jsx';

const cache = new Map();
const pending = new Map();
const maxAge = 60_000;

function load(path, bypass) {
  const saved = cache.get(path);
  if (!bypass && saved?.expires > Date.now()) return { promise: Promise.resolve(saved.data), release() {} };

  let request = pending.get(path);
  if (!request) {
    const controller = new AbortController();
    request = { controller, readers: 0 };
    const active = request;
    request.promise = fetch(path, { signal: controller.signal, cache: bypass ? 'reload' : 'default' }).then(async (response) => {
      const body = await response.json().catch(() => null);
      if (!response.ok || !body) throw new Error(body?.error || 'UPSTREAM_UNAVAILABLE');
      if (!body.missing?.length) cache.set(path, { data: body, expires: Date.now() + maxAge });
      return body;
    }).finally(() => {
      if (pending.get(path) === active) pending.delete(path);
    });
    pending.set(path, request);
  }
  request.readers += 1;
  return {
    promise: request.promise,
    release() {
      request.readers -= 1;
      queueMicrotask(() => {
        if (request.readers === 0 && pending.get(path) === request) {
          pending.delete(path);
          request.controller.abort();
        }
      });
    },
  };
}

export function useApi(endpoint) {
  const { language } = useLanguage();
  const path = endpoint && language === 'en' ? `${endpoint}${endpoint.includes('?') ? '&' : '?'}lang=en` : endpoint;
  const [attempt, setAttempt] = useState(0);
  const [result, setResult] = useState(null);

  useEffect(() => {
    if (!path) return undefined;
    let active = true;
    const request = load(path, attempt > 0);
    request.promise.then((data) => {
      if (active) setResult({ path, attempt, data });
    }).catch((error) => {
      if (active && error.name !== 'AbortError') setResult({ path, attempt, error: error instanceof TypeError ? 'NETWORK' : error.message });
    });
    return () => {
      active = false;
      request.release();
    };
  }, [path, attempt]);

  const current = result?.path === path && result?.attempt === attempt ? result : null;
  return { data: current?.data, error: current?.error, loading: Boolean(path && !current), retry: () => setAttempt((value) => value + 1) };
}
