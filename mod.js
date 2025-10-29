import localforage from 'https://esm.sh/localforage@1.10.0'

export const createIsoDB = async (appname) => {
  if (!appname) { 
    console.log('NO NAMESPACE') 
    return 
  }

  const db = {}
  
  const isDeno = typeof Deno !== "undefined" && !!Deno?.version?.deno;

  const cache = new Map()

  if (isDeno) {
    const kv = await Deno.openKv()
    db.get = async (k) => {
      if (cache.has(k)) return cache.get(k)
      const r = await kv.get([appname, k])
      const v = r?.value
      if (v !== undefined) cache.set(k, v);
      return v
    } 
    db.put = async (k, v) => {
      cache.set(k, v)
      await kv.set([appname, k], v)
    }
    db.rm = async (k) => {
      cache.delete(k)
      await kv.delete([appname, k])
    }
    db.clear = async () => {
      cache.clear()
      for await (const entry of kv.list({ prefix: [appname] })) {
        await kv.delete(entry.key)
      }
    }
    return db
  } else {
    localforage.config({name: appname})
    db.get = async (k) => {
      if (cache.has(k)) return cache.get(k)
      const v = await localforage.getItem(k)
      if (v !== undefined) cache.set(k, v)
      return v
    }
    db.put = async (k, v) => {
      cache.set(k, v)
      await localforage.setItem(k, v)
    }
    db.rm = async (k) => {
      cache.delete(k)
      await localforage.removeItem(k)
    }
    db.clear = async () => {
      cache.clear()
      await localforage.clear()
    }
    return db
  }
}
