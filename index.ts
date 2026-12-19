import index from "./index.html";

const server = Bun.serve({
  hostname: "127.0.0.1",
  routes: {
    "/": index,
  },
});

console.log(server.url.href);