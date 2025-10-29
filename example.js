import { createIsoDB } from "./mod.js";

const db = await createIsoDB({ namespace: "app1" });

await db.put("user", { name: "Alice", age: 30 });
await db.put("count", 42);

console.log(await db.get("user")); // { name: "Alice", age: 30 }

const all = await db.list();
console.log(all);
// [
//   { key: 'user', value: { name: 'Alice', age: 30 } },
//   { key: 'count', value: 42 }
// ]

await db.rm("count");
await db.clear();
