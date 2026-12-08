#!/usr/bin/env bash
# Builds a static `out/` folder (for shared hosting / public_html upload).
#
# Route handlers cannot be statically exported, so src/app/api is parked
# outside src/ for the duration of the build and restored afterwards, even if
# the build fails. Enquiry forms fall back to sending via EmailJS from the
# browser when /api/enquiry answers 404 (see src/utils/emailjs.ts).
set -euo pipefail
cd "$(dirname "$0")/.."

API_DIR="src/app/api"
PARKED=".api-parked"

restore() {
  if [ -d "$PARKED" ]; then
    rm -rf "$API_DIR"
    mv "$PARKED" "$API_DIR"
  fi
}
trap restore EXIT

rm -rf out .next
if [ -d "$API_DIR" ]; then mv "$API_DIR" "$PARKED"; fi

STATIC_EXPORT=1 npx next build

# postbuild (generate-sitemaps.mjs) writes sitemaps into public/ after out/ was
# already copied from it — bring them across.
cp public/sitemap*.xml out/ 2>/dev/null || true
cp public/.htaccess out/.htaccess 2>/dev/null || true

echo
echo "Static export ready: $(pwd)/out ($(du -sh out | cut -f1))"
