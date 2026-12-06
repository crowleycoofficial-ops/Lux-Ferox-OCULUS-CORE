# Groq — manual INTELLECTUS smoke test

This is a one-case synthetic connectivity test, not a deployment or a cognitive ranking. Keep Groq on Free with no billing/payment method or other concurrent inference. Check available quota in the Groq dashboard before dispatch. The owner must explicitly attest that state; software does not independently verify account billing. The model endpoint is pinned to Groq GPT-OSS-120B, service tier on_demand, max 1024 output tokens, no tools, no retries. No real visitor question or site document is transmitted.

Repository Actions secret: GROQ_API_KEY. Never add keys to files, issues, or chat. In Actions select "INTELLECTUS - test Groq 120B manuel", Run workflow, main, check confirmation and Run workflow. Only the owner on main can dispatch the job; no PR or push triggers, no schedule, no reruns. One dispatch per UTC day, including failures/skips. Concurrency lock and Actions API history check fail closed. Do not remove runs to bypass the gate. The provider-side Free limit remains the economic protection. GitHub history is not a tamperproof account ledger; never use other parallel pilots or reset the guard.

Secret is supplied only to the single inference step, after offline tests and guard. Public log OCULUS_SMOKE_RESULT contains only fixed identifiers, validated token counts, HTTP status, latency, format/reference/abstention results and an elementary lexical check for bronze. No provider response text or headers, no keys. The lexical check is not semantic adjudication. A successful response proves one request, not production readiness or verified zero billing. Inspect Groq dashboard for cost. No Worker deployment or public access.

If the workflow fails, inspect status; do not retry that day. 401/403: key or access; 429: quota; 400: API mismatch; other: inspect safe metadata. API may return no usage. Never post error bodies that might include confidential values.

Reference: https://console.groq.com/docs/billing-faqs ; https://console.groq.com/docs/model/openai/gpt-oss-120b ; https://console.groq.com/docs/service-tiers ; https://docs.github.com/en/actions/reference/workflows-and-actions/workflow-syntax
