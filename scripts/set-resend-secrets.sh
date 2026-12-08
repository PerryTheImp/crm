#!/usr/bin/env bash
# Wire Resend (or any email provider) secrets to Railway api + Vercel prod/preview.
# Reads the key silently and never echoes it. Triggers api redeploy at the end.
set -euo pipefail

read -r -p "Resend API key (starts with re_): " RESEND_KEY
if [ -z "$RESEND_KEY" ]; then
  echo "Empty key — aborting." >&2
  exit 1
fi

read -r -p "From address (e.g. onboarding@resend.dev or noreply@yourdomain.com): " EMAIL_FROM
if [ -z "$EMAIL_FROM" ]; then
  echo "Empty from — aborting." >&2
  exit 1
fi

echo
echo "→ Railway api: RESEND_API_KEY + EMAIL_FROM"
railway variable set "RESEND_API_KEY=$RESEND_KEY" --service api --skip-deploys >/dev/null
railway variable set "EMAIL_FROM=$EMAIL_FROM"      --service api --skip-deploys >/dev/null

echo "→ Vercel Production: RESEND_API_KEY + EMAIL_FROM"
vercel env rm RESEND_API_KEY production --yes 2>/dev/null || true
vercel env add RESEND_API_KEY production --value "$RESEND_KEY" --yes >/dev/null
vercel env rm EMAIL_FROM      production --yes 2>/dev/null || true
vercel env add EMAIL_FROM      production --value "$EMAIL_FROM" --yes >/dev/null

echo "→ Vercel Preview: RESEND_API_KEY + EMAIL_FROM"
vercel env rm RESEND_API_KEY preview --yes 2>/dev/null || true
vercel env add RESEND_API_KEY preview --value "$RESEND_KEY" --yes >/dev/null
vercel env rm EMAIL_FROM      preview --yes 2>/dev/null || true
vercel env add EMAIL_FROM      preview --value "$EMAIL_FROM" --yes >/dev/null

unset RESEND_KEY

echo
echo "✓ Secrets set. Redeploying api so it picks up RESEND_API_KEY…"
railway up --service api --detach

echo
echo "All done. Next step: enable emailAndPassword in packages/auth/src/auth.ts."
