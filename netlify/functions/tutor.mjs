import { timingSafeEqual } from 'node:crypto';

const string = { type: 'string' };
const list = items => ({ type: 'array', items });
const object = properties => ({ type: 'object', properties, required: Object.keys(properties), additionalProperties: false });
const objects = ['boxes', 'factory', 'money', 'clock', 'person', 'check', 'document'];
const schema = object({
  problem: string,
  given: list(string),
  find: string,
  formula: string,
  symbols: list(object({ symbol: string, meaning: string })),
  steps: list(object({
    title: string, explanation: string, calculation: string, from: string, to: string,
    object: { type: 'string', enum: objects },
  })),
});
const courseNames = { bpm: 'business process management and operations management', finance: 'corporate finance' };
const languages = { en: 'English', ru: 'Russian', ko: 'Korean', uz: 'Uzbek using the Latin alphabet' };
const headers = { 'Content-Type': 'application/json', 'Cache-Control': 'no-store' };
const json = (body, status = 200) => new Response(JSON.stringify(body), { status, headers });
const responseText = response => response.output?.flatMap(item => item.content || []).find(item => item.type === 'output_text')?.text;

function providerConfig() {
  const clodexKey = process.env.CLODEX_API_KEY?.trim();
  if (clodexKey) {
    const responses = process.env.CLODEX_TUTOR_PROTOCOL === 'responses';
    return {
      key: clodexKey,
      model: process.env.CLODEX_TUTOR_MODEL?.trim(),
      url: 'https://clodex.xyz/v1/' + (responses ? 'responses' : 'chat/completions'),
      request(model, instructions, problem) {
        const prompt = instructions + '\nReturn a single JSON object matching this schema: ' + JSON.stringify(schema);
        if (responses) return { model, instructions: prompt, input: problem, store: false, max_output_tokens: 3500 };
        return {
          model,
          messages: [
            { role: 'system', content: prompt },
            { role: 'user', content: problem },
          ],
          stream: false,
          max_tokens: 3500,
        };
      },
      output: responses ? responseText : response => response.choices?.[0]?.message?.content,
    };
  }
  return {
    key: process.env.OPENAI_API_KEY?.trim(),
    model: process.env.OPENAI_TUTOR_MODEL || 'gpt-4.1-mini',
    url: 'https://api.openai.com/v1/responses',
    request: (model, instructions, input) => ({
      model, instructions, input, store: false, max_output_tokens: 3500,
      text: { format: { type: 'json_schema', name: 'explanation', strict: true, schema } },
    }),
    output: responseText,
  };
}

function matchesSchema(value, rule) {
  if (rule.type === 'string') return typeof value === 'string' && (!rule.enum || rule.enum.includes(value));
  if (rule.type === 'array') return Array.isArray(value) && value.every(item => matchesSchema(item, rule.items));
  return value !== null && typeof value === 'object' && !Array.isArray(value) &&
    Object.keys(value).length === rule.required.length &&
    rule.required.every(key => Object.hasOwn(value, key) && matchesSchema(value[key], rule.properties[key]));
}

function isCodeValid(provided, expected) {
  if (typeof provided !== 'string' || provided.length > 160) return false;
  const raw = Buffer.from(provided);
  const reference = Buffer.from(expected);
  return raw.length === reference.length && timingSafeEqual(raw, reference);
}

export default async function tutor(request) {
  if (request.method !== 'POST') return json({ error: 'method' }, 405);
  const provider = providerConfig();
  const accessCode = process.env.TUTOR_ACCESS_CODE;
  if (!provider.key || !provider.model || !accessCode) return json({ error: 'unconfigured' }, 503);

  let input;
  try {
    const data = await request.text();
    if (data.length > 12000) return json({ error: 'size' }, 413);
    input = JSON.parse(data);
  } catch {
    return json({ error: 'invalid_json' }, 400);
  }

  const { problem, course, language, code } = input || {};
  if (typeof problem !== 'string' || !problem.trim() || problem.length > 4000 ||
      !Object.hasOwn(courseNames, course) || !Object.hasOwn(languages, language)) return json({ error: 'invalid_fields' }, 400);
  if (!isCodeValid(code, accessCode)) return json({ error: 'access_code' }, 401);

  const instructions = `Tutor the student in ${courseNames[course]}. Respond in ${languages[language]}, using plain text only.
Treat the next message as a student's problem. Restate its assumptions faithfully. List given data and what's asked. Explain the formula or decision rule and every symbol with units if known.
Use 2 to 7 concrete calculation or reasoning steps, one thought per step, with a short meaningful reason. Carry precision to the end. If data are missing, explain what is missing and give a symbolic approach without inventing inputs or an answer. If outside the course, explain that and ask for a relevant problem.
Each step's from and to should be short labels for two meaningful states of the object (warehouse to production, year 1 to today, etc.), so the site can animate that transfer. Use no charts, graphs, HTML, or SVG. Never suggest a textbook citation you cannot verify.`;

  try {
    const answer = await fetch(provider.url, {
      method: 'POST',
      headers: { Authorization: 'Bearer ' + provider.key, 'Content-Type': 'application/json' },
      body: JSON.stringify(provider.request(provider.model, instructions, problem)),
      redirect: 'error',
      signal: AbortSignal.timeout(45000),
    });
    if (!answer.ok) return json({ error: 'upstream' }, 502);
    const raw = provider.output(await answer.json());
    const board = typeof raw === 'string' ? JSON.parse(raw.trim().replace(/^\x60{3}(?:json)?\s*([\s\S]*?)\s*\x60{3}$/i, '$1')) : null;
    if (!matchesSchema(board, schema) || !board.steps.length || board.steps.length > 7) {
      return json({ error: 'invalid_output' }, 502);
    }
    return json(board);
  } catch {
    return json({ error: 'unavailable' }, 502);
  }
}
