#!/bin/bash
# Curl-check every PeakGuard route + key assets against the local prod server.
BASE="http://localhost:3100"
FAIL=0
check() {
  code=$(curl -s -o /dev/null -w "%{http_code}" --max-time 15 "$BASE$1")
  if [ "$code" = "200" ]; then echo "200 $1"; else echo "FAIL $code $1"; FAIL=1; fi
}
for r in / /about /services /services/roof-replacement /services/roof-repair /services/roof-installation /services/roof-inspection /services/storm-damage-roof-repair /services/hail-damage-roof-repair /services/metal-roofing /residential-roofing /commercial-roofing /service-areas /contact /get-a-free-estimate /thank-you /faq /privacy-policy /terms-and-conditions /sitemap.xml /robots.txt; do
  check "$r"
done
for img in hero.jpg roof-replacement.jpg roof-repair.jpg roof-installation.jpg roof-inspection.jpg storm-damage.jpg hail-damage.jpg metal-roofing.jpg residential.jpg commercial.jpg about.jpg gallery-shingles.jpg gallery-slate.jpg gallery-dusk.jpg; do
  check "/images/$img"
done
# 404 behaviour
code=$(curl -s -o /dev/null -w "%{http_code}" --max-time 15 "$BASE/definitely-not-a-page")
echo "$code /definitely-not-a-page (expect 404)"
[ "$code" != "404" ] && FAIL=1
exit $FAIL
