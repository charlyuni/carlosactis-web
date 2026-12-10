# WhatsApp Cloud API — Carlos Actis

## Goal
Use an **exclusive business phone number** for Carlos Actis, connected to the Meta WhatsApp Cloud API and, later, to the private CRM. Start in test mode; do not activate an automatic conversational agent or spend on messaging before the owner confirms the account and pricing.

## Setup with the existing Meta app
- App ID already selected: `1498097769082725`. Open the WhatsApp product in Meta for Developers for that app.
- Use the **temporary test number** first, if offered, and Meta's sample test recipient to verify the API while the business phone number is being sourced.
- For the dedicated production number, choose a mobile or landline that can reliably receive SMS or voice verification and is owned by the business. Avoid a number tied to a personal WhatsApp account. Record country, ownership and renewal terms.
- Register and verify the number using Meta's official WhatsApp Manager / Cloud API onboarding flow, which may require 2-step verification PIN and business asset setup.
- After registration, record only the nonsecret IDs: WhatsApp phone number ID and WhatsApp Business Account ID. Keep access tokens and app secret in server-only Sensitive environment variables.

## Vercel environment configuration
- `META_WEBHOOK_VERIFY_TOKEN`: a long random secret chosen for callback verification; put the exact same value in the Meta webhook configuration screen.
- `META_APP_SECRET`: Meta app secret, Sensitive.
- `WHATSAPP_ACCESS_TOKEN`: a sufficiently scoped official WhatsApp Cloud API access token, Sensitive. Instagram tokens are **not interchangeable** with WhatsApp tokens.
- `WHATSAPP_PHONE_NUMBER_ID`: ID of the business number, not its visible telephone digits.
- `WHATSAPP_BUSINESS_ACCOUNT_ID`: Meta business messaging account identifier (not a secret).

Webhook callback for the WhatsApp product:
`https://www.carlosactis.com/api/webhooks/whatsapp`

The GET endpoint accepts Meta's verification challenge when tokens match. The POST endpoint checks `X-Hub-Signature-256` using the request body and Meta App Secret and acknowledges valid WhatsApp events. It does **not** store or respond to messages yet.

## Verification
1. Confirm Vercel has deployed the latest commit.
2. In Meta app, set WhatsApp webhook callback and verify token and subscribe to the appropriate `messages` webhook field for the connected business account.
3. Test Meta's webhook verification, then send a message from an authorized test recipient.
4. Sign in at `https://www.carlosactis.com/admin` and click **Comprobar Instagram, LinkedIn y WhatsApp** to check read-only phone ID access. A successful read does not prove message delivery.
5. Check webhook delivery logs in Meta / Vercel, without logging or exposing sensitive message contents.

## Before activating WhatsApp automations
- Obtain explicit opt-ins when required, respect applicable WhatsApp customer-service windows and approved template requirements; check current Meta pricing (including service messages) and billing status.
- Extend CRM with consent records, conversations, deduplication by WhatsApp message ID, retention/deletion rules, and a queue for human-reviewed draft responses.
- Add an emergency human handoff and a kill-switch; no autonomous marketing broadcasts.
- Do not use Meta's production number for public marketing before business verification and operational readiness.
