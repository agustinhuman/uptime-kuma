# Push API Examples - Bash/cURL

The Push API supports both GET and POST methods.

## Using GET (Query Parameters)

The traditional approach using query parameters:

```bash
curl "https://example.com/api/push/key?status=up&msg=OK&ping="
```

See `index.sh` for a complete example.

## Using POST (JSON Body)

Send parameters in the request body as JSON:

```bash
curl -X POST "https://example.com/api/push/key" \
  -H "Content-Type: application/json" \
  -d '{"status":"up","msg":"OK","ping":""}'
```

See `post-json.sh` for a complete example.

## Using POST (Form-Encoded Body)

Send parameters in the request body as form data:

```bash
curl -X POST "https://example.com/api/push/key" \
  -H "Content-Type: application/x-www-form-urlencoded" \
  -d "status=up&msg=OK&ping="
```

See `post-form.sh` for a complete example.

## Parameters

All methods support the following parameters:

- `status`: Monitor status - `up` or `down` (default: `up`)
- `msg`: Status message (default: `OK`)
- `ping`: Response time in milliseconds (optional)

## Note

When using POST, body parameters take precedence over query parameters if both are provided.
