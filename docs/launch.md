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
