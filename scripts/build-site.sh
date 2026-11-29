#!/usr/bin/env bash
# Copies the static site (and nothing else) into _site/ for deployment.
set -euo pipefail
cd "$(dirname "$0")/.."
rm -rf _site
mkdir -p _site
cp index.html _site/
cp -r css js _site/
touch _site/.nojekyll
echo "Built _site/:"
find _site -type f | sort
