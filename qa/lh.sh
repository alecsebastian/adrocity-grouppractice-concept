#!/usr/bin/env bash
# Mobile Lighthouse on the static export. Usage: bash qa/lh.sh [base]  (needs qa/serve.mjs running)
BASE=${1:-http://localhost:3201}
export CHROME_PATH=${CHROME_PATH:-$(node -e "console.log(require('playwright').chromium.executablePath())")}
mkdir -p qa/lighthouse
for r in "" team/ team/maya-okafor/ services/trauma-and-emdr/ get-started/; do
  n=$(echo "home$r" | tr '/' '_')
  npx lighthouse "$BASE/$r" --quiet --chrome-flags="--headless=new" --output=json --output-path="qa/lighthouse/$n.json" \
    --only-categories=performance,accessibility,best-practices,seo >/dev/null 2>&1
  node -e "const r=require('./qa/lighthouse/$n.json');const c=r.categories;const a=r.audits;console.log('/$r'.padEnd(30),Object.values(c).map(x=>x.id.slice(0,4)+':'+Math.round(x.score*100)).join(' '),'| LCP',a['largest-contentful-paint'].displayValue,'CLS',a['cumulative-layout-shift'].displayValue,'TBT',a['total-blocking-time'].displayValue)"
done
