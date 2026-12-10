# Commercial launch
1. Verify Vercel production build and domain.
2. Verify domain ownership in Google Search Console via Cloudflare TXT; submit https://www.carlosactis.com/sitemap.xml.
3. Create Supabase project in EU region and run supabase/migrations/001_commercial.sql.
4. Configure server-only SUPABASE_URL and SUPABASE_SECRET_KEY in Vercel. Never expose the service role in NEXT_PUBLIC variables.
5. Before enabling lead collection: publish privacy notice with controller identity, contact, retention and rights; add consent acknowledgement, server validation and abuse protection.
6. Implement admin authentication with explicit owner allowlist and server authorization.
7. Verify Meta token type, scopes and account ID; test read-only connection first. Store credentials server-side. Never commit tokens.
8. Add editorial approval queue; publish only approved content. Confirm API permissions and review requirements.
9. Connect booking, transactional email and conversion measurement.
10. Test end-to-end before advertising.

## Commercial diagnostic v1 (2026-12-10)
- Public website: guided, rules-based diagnosis in `app/components/diagnostic-assistant.tsx`. Five inputs, illustrative savings range, client-side only. Not a generative model; nothing written to CRM.
- Private owner-only AI prototype: `/admin/ai-lab` with `/api/admin/ai-diagnostic` using the Anthropic Messages API. Requires Supabase Auth owner login + `ADMIN_EMAIL` and a server-only `ANTHROPIC_API_KEY`; optional `ANTHROPIC_DIAGNOSTIC_MODEL` (defaults to claude-haiku-4-5) and `ANTHROPIC_WORKSPACE_ID` for organization-scoped keys. Without key, route returns 503 and spends nothing.
- Do not set `NEXT_PUBLIC_ANTHROPIC_API_KEY`. Never check API keys into GitHub.
- Before turning AI on, confirm API billing budget and account spend controls; verify the owner login, live deployment and key. Before making generative diagnostics public, add robust distributed rate limits, human verification/anti-abuse, privacy policy, observability and a maximum monthly budget.
- Do not claim ROI, guaranteed savings or successful client deployments. All calculations are illustrative.

## Public CRM intake (2026-12-10)
- A new optional contact form appears after the guided diagnosis. The local diagnosis itself still does not transmit data to the server.
- POST `/api/leads` checks fields, consent and Cloudflare Turnstile verification; only then inserts into private `public.leads` using server-only `SUPABASE_SECRET_KEY`.
- Activation requires all of `SUPABASE_URL`, `SUPABASE_SECRET_KEY`, `PRIVACY_CONTACT_EMAIL`, `TURNSTILE_SECRET_KEY` and `NEXT_PUBLIC_TURNSTILE_SITE_KEY`. If missing, contact intake fails closed.
- The Cloudflare Turnstile widget must allow `www.carlosactis.com` and `carlosactis.com`; set the secret as Sensitive in Vercel. Public site key is intentionally non-secret. Create the widget on the free Cloudflare Turnstile tier.
- Set `PRIVACY_CONTACT_EMAIL` to an address the controller actually monitors; review privacy policy, supplier processing terms, international transfer information and a concrete retention policy before activation.
- No automatic marketing emails or generative model calls. Need explicit approval before enabling external campaigns.
- Test from production with an authorized synthetic lead and verify it arrives in /admin. Delete test record after verification.

## Social media and WhatsApp integrations (2026-12-10)

### Claude content drafting
- An authenticated owner can generate platform-specific Instagram, Facebook or LinkedIn drafts in `/admin`. This calls Anthropic Messages API server-side, writes a `draft` to `content_queue`, and does **not** publish.
- The owner can approve a saved draft in the admin. Approval does **not** trigger publishing yet.
- An automatic draft worker lives at `GET /api/cron/social-drafts` and is registered in `vercel.json` for Monday, Wednesday and Friday at 08:00 UTC. It requires both `CRON_SECRET` (Sensitive) and `SOCIAL_AUTODRAFT_ENABLED=true`. With either absent, it does not generate content. The worker creates at most one draft for LinkedIn and one for Instagram per run and skips channels already having content saved that UTC day. Use an account plan that permits your commercial usage and check Vercel Cron pricing/terms before activation.
- Generated content should be reviewed before publishing. Instagram captions also require image/video assets, a professional account, relevant Meta scopes, and account/token validation. LinkedIn requires a developer application, OAuth and posting permissions; no LinkedIn access token is stored yet. Nothing is auto-published.

### WhatsApp Cloud API
- Webhook callback is `https://www.carlosactis.com/api/webhooks/whatsapp`. It responds to Meta's subscription verification challenge and checks `X-Hub-Signature-256` using an HMAC SHA-256 of the raw request body.
- Required server-only env variables: `META_WEBHOOK_VERIFY_TOKEN` (a long random value you choose), `META_APP_SECRET` (Meta app secret). They should never appear in chat, frontend, repository, or browser.
- In Meta Developer Dashboard, configure the WhatsApp product's callback URL and matching verify token, then subscribe to the appropriate WhatsApp Business Account message events.
- Webhooks are deliberately acknowledged without reading/storing message contents or sending replies. This is connection infrastructure, not an active chatbot.
- Before enabling message-driven CRM or auto-replies: verify phone-number ID and WABA ID, account authorization, `WHATSAPP_ACCESS_TOKEN`, customer initiated 24-hour service window, opt-in and business initiated templates, event deduplication, logging and data retention, message costs and provider rules. A dedicated company number is recommended. Do not send marketing messages without proper opt-in and approved templates.

### Social credentials
- Existing Meta variables reported by the owner: `INSTAGRAM_ACCESS_TOKEN`, `INSTAGRAM_USER_ID`, `META_APP_ID`, `META_CONFIG_ID`. They are not yet verified by an Instagram API read-only request.
- Do not use a LinkedIn personal password or scrape the site. Authorized publication must use LinkedIn OAuth with `w_member_social` for personal posts or a suitable organization scope and Page roles for company posts.
