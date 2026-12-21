#!/usr/bin/env bash
# Smoke test: boot the static server, verify key assets respond, then shut down.
set -euo pipefail

PORT="${PORT:-8099}"
ROOT="$(cd "$(dirname "$0")/.." && pwd)"

python3 -m http.server "$PORT" --directory "$ROOT" >/dev/null 2>&1 &
SERVER_PID=$!
trap 'kill "$SERVER_PID" 2>/dev/null || true' EXIT

# Wait for the server to accept connections (max ~10s)
for _ in $(seq 1 20); do
  if curl -fsS "http://localhost:${PORT}/" -o /dev/null 2>/dev/null; then
    break
  fi
  sleep 0.5
done

fail=0
check() {
  local path="$1"
  if curl -fsS "http://localhost:${PORT}${path}" -o /dev/null; then
    echo "OK   ${path}"
  else
    echo "FAIL ${path}"
    fail=1
  fi
}

check "/index.html"
check "/css/styles.css"
check "/js/main.js"
check "/assets/favicon.svg"
check "/robots.txt"

if [ "$fail" -ne 0 ]; then
  echo "Smoke test FAILED"
  exit 1
fi

echo "Smoke test passed ✔"
