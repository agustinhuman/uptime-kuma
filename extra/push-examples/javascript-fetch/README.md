# Push API Examples - JavaScript/Fetch

The Push API supports both GET and POST methods.

## Using GET (Query Parameters)

The traditional approach using query parameters:

```javascript
const pushURL = "https://example.com/api/push/key?status=up&msg=OK&ping=";
await fetch(pushURL);
```

See `index.js` for a complete example.

## Using POST (JSON Body)

Send parameters in the request body as JSON:

```javascript
const pushURL = "https://example.com/api/push/key";
await fetch(pushURL, {
    method: 'POST',
    headers: {
        'Content-Type': 'application/json',
    },
    body: JSON.stringify({
        status: 'up',
        msg: 'OK',
        ping: ''
    })
});
```

See `post-json.js` for a complete example.

## Parameters

All methods support the following parameters:

- `status`: Monitor status - `up` or `down` (default: `up`)
- `msg`: Status message (default: `OK`)
- `ping`: Response time in milliseconds (optional)

## Compatibility

These examples work with:
- Node.js >= 18
- Deno
- Bun

## Note

When using POST, body parameters take precedence over query parameters if both are provided.
