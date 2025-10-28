# How to run

## Using GET (Query Parameters)

Node.js (ts-node)

```bash
ts-node index.ts
```

Deno

```bash
deno run --allow-net index.ts
```

Bun.js

```bash
bun index.ts
```

## Using POST (JSON Body)

Node.js (ts-node)

```bash
ts-node post-json.ts
```

Deno

```bash
deno run --allow-net post-json.ts
```

Bun.js

```bash
bun post-json.ts
```

## API Methods

The Push API supports both GET and POST methods:

- **GET**: Parameters sent as query string (e.g., `?status=up&msg=OK`)
- **POST**: Parameters sent in request body as JSON

When using POST, body parameters take precedence over query parameters if both are provided.
