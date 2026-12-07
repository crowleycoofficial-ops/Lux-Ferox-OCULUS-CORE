// Candidate catalogue, not a billing entitlement or live availability check.
export const RETIRED = Object.freeze(['cf-nemotron','cf-qwq']);
export const CANDIDATES = Object.freeze([
  { id: 'groq-gpt-oss', provider: 'groq', model: 'openai/gpt-oss-120b', totalB: 117, nominalB: 120, freeLimits: { requestsDay: 1000, tokensDay: 200000, tokensMinute: 8000 } },
  { id: 'cf-gpt-oss', provider: 'cloudflare', model: '@cf/openai/gpt-oss-120b', totalB: 117, nominalB: 120, neuronsPerMillion: { input: 31818, output: 68182 } },
  { id: 'cf-nemotron', provider: 'cloudflare', model: '@cf/nvidia/nemotron-3-120b-a12b', totalB: 120, activeB: 12, neuronsPerMillion: { input: 45455, output: 136364 } },
  { id: 'cf-llama', provider: 'cloudflare', model: '@cf/meta/llama-3.3-70b-instruct-fp8-fast', totalB: 70, neuronsPerMillion: { input: 26668, output: 204805 } },
  { id: 'cf-qwq', provider: 'cloudflare', model: '@cf/qwen/qwq-32b', totalB: 32, neuronsPerMillion: { input: 60000, output: 90909 } },
  { id: 'or-nemotron-vl', provider: 'openrouter', model: 'nvidia/nemotron-3.5-super-vl:free', totalB: 120, activeB: 12, freeLimits: { requestsDay: 50, requestsMinute: 20 } }
].map(x => Object.freeze(x)));
export const DOCUMENTED_AT = '2026-12-06';
// Free admission is a fail-closed design contract. These flags are internal
// administrator attestations; never take them from browser requests.
export function eligible(candidate, state, now = Date.now()) {
  if (!candidate || RETIRED.includes(candidate.id) || candidate.totalB < 32 || !state) return false;
  const known = CANDIDATES.find(c => c.id === candidate.id);
  if (!known || known.provider !== candidate.provider || known.model !== candidate.model || known.totalB !== candidate.totalB) return false;
  if (candidate.provider === 'openrouter' && !candidate.model.endsWith(':free')) return false;
  const checked = Date.parse(state.checkedAt);
  const days = state.validForDays === undefined ? 1 : state.validForDays;
  if (!Number.isInteger(days) || days < 1 || days > (candidate.id === 'groq-gpt-oss' ? 30 : 1)) return false;
  return state.enabled === true && state.freeOnly === true && state.noPaidFallback === true &&
    state.billingVerified === true && state.publicUseApproved === true &&
    Number.isFinite(checked) && checked <= now && now - checked <= days * 86400000;
}
export function dailyEstimate(id, input, output) {
  if (![input,output].every(x=>Number.isSafeInteger(x)&&x>0)) throw new TypeError('Positive token counts required');
  const c=CANDIDATES.find(x=>x.id===id);
  if(!c) throw new RangeError('Unknown candidate');
  if(c.neuronsPerMillion) return Math.floor(10000/(input*c.neuronsPerMillion.input/1e6+output*c.neuronsPerMillion.output/1e6));
  if(c.freeLimits.tokensDay) return Math.min(c.freeLimits.requestsDay,Math.floor(c.freeLimits.tokensDay/(input+output)));
  return c.freeLimits.requestsDay;
}
