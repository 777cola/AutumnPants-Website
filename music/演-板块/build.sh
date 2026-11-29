#!/bin/bash
# Build script: builds the project and publishes to ../../stage/
# Usage: bash build.sh
# 说明：构建产物在 dist/，发布页在 /music/stage/（images/videos 常驻该目录，构建不会动它们）
set -e
cd "$(dirname "$0")"

echo "🏗️  Building..."
npx vite build
echo "🔧 Post-processing..."
python3 fix.py

STAGE="$(cd .. && pwd)/stage"
mkdir -p "$STAGE/assets"
rm -f "$STAGE"/assets/index-*.js "$STAGE"/assets/index-*.css
cp dist/index.html "$STAGE/index.html"
cp dist/assets/index-*.js dist/assets/index-*.css "$STAGE/assets/"
echo "🚀 Published: $STAGE/index.html"
