import { html } from "hono/html";

export function counter(count: number) {
  return html`
<!DOCTYPE html>
<html lang="ja">
<head>
    <meta charset="utf-8">
    <meta name="viewport" content="width=device-width, initial-scale=1">
    <title>Counter</title>
    <script src="/htmx.min.js"></script>
</head>
<body>
    <h1>Counter</h1>

    <form id="counter"
          hx-target:inherited="#counter"
          hx-select:inherited="#counter"
          hx-swap:inherited="outerHTML">

        <input type="hidden" name="count" value="${count}">

        <p>Current count: ${count}</p>

        <button type="button"
                class="btn btn-primary"
                hx-post="?handler=Increment">
            +1
        </button>

        <button type="button"
                class="btn btn-secondary"
                hx-post="?handler=Decrement">
            -1
        </button>
    </form>
</body>
</html>
`;
}