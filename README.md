# iso-db

**iso-db** is an **isomorphic JavaScript key-value store** that works seamlessly in both **browsers** and **Deno**. It provides a consistent API across environments with optional **in-memory caching**, making offline-first applications simple and performant.

## Features

- ✅ Unified API: `get`, `put`, `rm`, `list`, `clear`  
- ✅ Works in **browser** with [localForage](https://github.com/localForage/localForage) (IndexedDB)  
- ✅ Works in **Deno** with [Deno.Kv](https://deno.land/manual@v1.37.0/runtime/kv)  
- ✅ In-memory caching for faster reads  
- ✅ JSON-friendly, automatically serializes objects in the browser  
- ✅ Offline-first support  

## Installation

### Deno
```ts
import { createIsoDB } from "./iso-db.js";
```

### Browser (ES Modules)
```html
<script type="module">
  import { createIsoDB } from "./iso-db.js";
</script>
```

## Usage

### Initialize Database
```ts
const db = await createIsoDB({ namespace: "app1" });
```

### Set Key-Value Pair
```ts
await db.put("user", { name: "Alice", age: 30 });
```

### Get Value
```ts
const user = await db.get("user");
console.log(user); // { name: "Alice", age: 30 }
```

### Delete Key
```ts
await db.rm("user");
```

### List All Keys
```ts
const all = await db.list();
console.log(all);
// [
//   { key: 'user', value: { name: "Alice", age: 30 } },
//   { key: 'count', value: 42 }
// ]
```

### Clear Database
```ts
await db.clear();
```

## Browser Example (HTML)
```html
<!DOCTYPE html>
<html>
<head>
  <title>iso-db Test</title>
  <script type="module">
    import { createIsoDB } from "./iso-db.js";

    const db = await createIsoDB({ namespace: "test-db" });
    await db.put("foo", "bar");
    console.log(await db.get("foo")); // "bar"
  </script>
</head>
<body></body>
</html>
```

## Notes
- The **in-memory cache** improves read performance but is ephemeral.  
- The **API is the same** across Deno and browsers.  
- Future enhancements may include batch operations, TTL, and cross-tab syncing.

---
MIT
