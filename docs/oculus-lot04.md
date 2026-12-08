# OCULUS IV — Cost policy and observability

## Operational constraints

- Only Groq GPT-OSS-120B can be admitted to production inference. Offline catalogue, benchmark and legacy quota units remain intact. No paid fallback.
- Existing attestations remain mandatory and expire after their configured validity (maximum 30 days). Missing, stale, incomplete and future attestations fail closed. No automatic renewal, no invented billing verification.
- Existing local ceilings remain 150 admissions/day, 150,000 accounted tokens/day and 7,000/minute. These are local safety limits, not evidence of actual Groq plan entitlements or a guarantee of zero cost.
- The daily GitHub workflow reads only /health, creates at most one open review issue under its fixed title, and raises a failed check when review is due or health is unavailable. It runs only on main. A healthy status means configuration and attestation, not provider billing or successful live inference.
- /health exposes review metadata; it never consults Groq or the quota Durable Object.

## Private daily telemetry

Optional /metrics requires a distinct 64-hex-character secret OCULUS_METRICS_TOKEN set by the owner in Cloudflare. Do not reuse the HMAC or Groq credentials. Without this optional secret the endpoint returns 404. Do not put the token in browser code, URLs, source, Actions logs or chat. The route has no CORS and no cache.

It reads the same global-v1 Durable Object as inference and exposes only current UTC-day aggregates: admitted, denied (capped at 1,000, with saturation flag), settled, knownTokens, refundedTokens, surchargeTokens, accountedTokens and local ceilings. A settled request is not necessarily a successful answer; knownTokens covers only valid usage reports received and settled. No questions, answers, IP addresses, pseudonyms, reservation IDs or raw policy are returned. Daily rollover resets these aggregates. No paid logging service, no prompt logging, no automatic metrics polling.

Remaining owner checks: actual account billing status, provider rate limits, privacy agreement, production CPU, live end-to-end inference, and deployment. The daily health alert is not active until this workflow is merged to main and the updated Worker is deployed. The optional metrics secret is not provisioned by this change.
