#!/bin/bash
# Filename: post-form.sh
# Example of using POST with form-urlencoded body
PUSH_URL="https://example.com/api/push/key"
INTERVAL=60

while true; do
    curl -s -o /dev/null -X POST "$PUSH_URL" \
        -H "Content-Type: application/x-www-form-urlencoded" \
        -d "status=up&msg=OK&ping="
    echo "Pushed!"
    sleep $INTERVAL
done
