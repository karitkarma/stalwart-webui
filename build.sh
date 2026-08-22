#!/bin/bash
set -euo pipefail

# Builds one zip per branding variant. Each variant is a Vite mode backed by an
# .env.<mode> file, so the branding is configuration and not a code fork.
# Usage: ./build.sh [variant ...]   (default: mail sending)

VARIANTS=("$@")
if [ ${#VARIANTS[@]} -eq 0 ]; then
  VARIANTS=(mail sending)
fi

# npm ci first: NODE_ENV=production would make it skip devDependencies,
# which is where the whole toolchain lives.
npm ci

export NODE_ENV=production
npx tsc -b

mkdir -p .ignore

for variant in "${VARIANTS[@]}"; do
  if [ ! -f ".env.${variant}" ]; then
    echo "missing .env.${variant}" >&2
    exit 1
  fi
  rm -rf dist
  npx vite build --mode "${variant}"
  rm -f ".ignore/webui-${variant}.zip"
  (cd dist && zip -qr "../.ignore/webui-${variant}.zip" .)
  echo "built .ignore/webui-${variant}.zip"
done
