const express = require("express");
const { createClient } = require("redis");

const app = express();
const port = process.env.PORT || 3000;
const cache = createClient({
  url: process.env.REDIS_URL || "redis://localhost:6379",
});

cache.on("error", (err) => console.error("redis error", err));

app.get("/products/:id", async (req, res) => {
  const key = `product:${req.params.id}`;
  const hit = await cache.get(key);
  if (hit) return res.json(JSON.parse(hit));
  const product = { id: req.params.id, name: `Product ${req.params.id}` };
  await cache.set(key, JSON.stringify(product), { EX: 60 });
  res.json(product);
});

cache.connect().then(() => {
  app.listen(port, () => console.log(`listening on ${port}`));
});
