import { createIsoDB } from "./db.js";

const db = await createIsoDB("app1");

await db.put("user", { name: "Alice", age: 30 });
await db.put("count", 42);

console.log(await db.get("user")); // { name: "Alice", age: 30 }

// [
//   { key: 'user', value: { name: 'Alice', age: 30 } },
//   { key: 'count', value: 42 }
// ]

await db.rm("count");
await db.clear();

console.log(await db.get("user"));
