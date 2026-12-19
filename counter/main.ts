import { Hono } from "hono";
import { counter } from "./counter";

const app = new Hono();

app.get("/", (c) => {
  return c.html(counter(0));
});

app.post("/", async (c) => {
  const body = await c.req.parseBody();
  const count = Number(body.count);

  switch (c.req.query("handler")) {
    case "Increment":
      return c.html(counter(count + 1));

    case "Decrement":
      return c.html(counter(count - 1));

    default:
      return c.text("Unknown handler", 400);
  }
});

app.get("/htmx.min.js", () => {
  return new Response(
    Bun.file(`${import.meta.dir}/htmx.min.js`),
  );
});

const server = Bun.serve({
  hostname: "127.0.0.1",
  fetch: app.fetch,
});

console.log(server.url.href);