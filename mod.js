import localforage from "https://esm.sh/localforage@1.10.0";

export const createIsoDB = async ({ namespace = "iso-db" } = {}) => {
  const isDeno = typeof Deno !== "undefined" && !!Deno?.version?.deno;
  const cache = new Map();

  if (isDeno) {
    const kv = await Deno.openKv();
    const prefix = [namespace];

    return {
      get: async (key) => {
        if (cache.has(key)) return cache.get(key);
        const res = await kv.get([...prefix, key]);
        const value = res?.value;
        if (value !== undefined) cache.set(key, value);
        return value;
      },
      put: async (key, value) => {
        cache.set(key, value);
        await kv.set([...prefix, key], value);
      },
      rm: async (key) => {
        cache.delete(key);
        await kv.delete([...prefix, key]);
      },
      clear: async () => {
        cache.clear();
        for await (const { key } of kv.list({ prefix })) {
          await kv.delete(key);
        }
      },
      list: async () => {
        const entries = [];
        const seenKeys = new Set();
        for (const [key, value] of cache.entries()) {
          seenKeys.add(key);
          entries.push({ key, value });
        }
        for await (const entry of kv.list({ prefix })) {
          const shortKey = entry.key.slice(prefix.length)[0];
          if (!seenKeys.has(shortKey)) entries.push({ key: shortKey, value: entry.value });
        }
        return entries;
      },
    };
  }

  localforage.config({ name: namespace });

  return {
    get: async (key) => {
      if (cache.has(key)) return cache.get(key);
      const val = await localforage.getItem(key);
      let value;
      try { value = JSON.parse(val); } catch { value = val; }
      if (value !== undefined) cache.set(key, value);
      return value;
    },
    put: async (key, value) => {
      cache.set(key, value);
      const stored = typeof value === "string" ? value : JSON.stringify(value);
      await localforage.setItem(key, stored);
    },
    rm: async (key) => {
      cache.delete(key);
      await localforage.removeItem(key);
    },
    clear: async () => {
      cache.clear();
      await localforage.clear();
    },
    list: async () => {
      const entries = [];
      const seenKeys = new Set();
      for (const [key, value] of cache.entries()) {
        seenKeys.add(key);
        entries.push({ key, value });
      }
      await localforage.iterate((value, key) => {
        if (!seenKeys.has(key)) {
          try { value = JSON.parse(value); } catch {}
          entries.push({ key, value });
        }
      });
      return entries;
    },
  };
};

