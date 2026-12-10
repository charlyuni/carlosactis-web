# Commercial launch
1. Verify Vercel production build and domain.
2. Verify domain ownership in Google Search Console via Cloudflare TXT; submit https://www.carlosactis.com/sitemap.xml.
3. Create Supabase project in EU region and run supabase/migrations/001_commercial.sql.
4. Configure server-only SUPABASE_URL and SUPABASE_SERVICE_ROLE_KEY in Vercel. Never expose the service role in NEXT_PUBLIC variables.
5. Before enabling lead collection: publish privacy notice with controller identity, contact, retention and rights; add consent acknowledgement, server validation and abuse protection.
6. Implement admin authentication with explicit owner allowlist and server authorization.
7. Verify Meta token type, scopes and account ID; test read-only connection first. Store credentials server-side. Never commit tokens.
8. Add editorial approval queue; publish only approved content. Confirm API permissions and review requirements.
9. Connect booking, transactional email and conversion measurement.
10. Test end-to-end before advertising.
