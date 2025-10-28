#!/bin/bash
# Filename: post-json.sh
# Example of using POST with JSON body
PUSH_URL="https://example.com/api/push/key"
INTERVAL=60

while true; do
    curl -s -o /dev/null -X POST "$PUSH_URL" \
        -H "Content-Type: application/json" \
        -d '{"status":"up","msg":"OK","ping":""}'
    echo "Pushed!"
    sleep $INTERVAL
done
