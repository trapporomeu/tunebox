// Languages without a bundled translation are translated once by the local
// language model (the one chosen for Captures) and kept in localStorage.
import en from '@/i18n/locales/en/translation.json';

// ISO 639-1 codes. Names come from Intl.DisplayNames, so no list of names
// has to be maintained here.
const WORLD_CODES =
  'af ak am ar as az be bg bm bn bo br bs ca ce co cs cy da de dz ee el en eo es et eu fa ff fi fo fr fy ga gd gl gn gu gv ha he hi hr ht hu hy ia id ig is it iu ja jv ka ki kk kl km kn ko ks ku kw ky la lb lg ln lo lt lu lv mg mi mk ml mn mr ms mt my nb nd ne nl nn no ny oc om or os pa pl ps pt qu rm rn ro ru rw sa sc sd se sg si sk sl sm sn so sq sr st su sv sw ta te tg th ti tk tl tn to tr ts tt ug uk ur uz vi wo xh yi yo zh zu'.split(
    ' ',
  );

const CACHE_PREFIX = 'tunebox:i18n:';
const BATCH = 40;

type Tree = { [key: string]: string | Tree };

export function languageName(code: string, inLanguage: string = code): string {
  try {
    const name = new Intl.DisplayNames([inLanguage], { type: 'language' }).of(code);
    if (name && name !== code) return name.charAt(0).toLocaleUpperCase(inLanguage) + name.slice(1);
  } catch {
    // Unknown to this browser: fall through to the code.
  }
  return code;
}

export function worldLanguages(exclude: readonly string[]) {
  const skip = new Set(exclude.map((c) => c.split('-')[0]));
  return WORLD_CODES.filter((c) => !skip.has(c))
    .map((code) => ({ code, label: languageName(code) }))
    .sort((a, b) => a.label.localeCompare(b.label));
}

export function cachedTranslation(code: string): Tree | null {
  try {
    const raw = localStorage.getItem(CACHE_PREFIX + code);
    return raw ? (JSON.parse(raw) as Tree) : null;
  } catch {
    return null;
  }
}

function flatten(tree: Tree, prefix = '', out: Record<string, string> = {}) {
  for (const [k, v] of Object.entries(tree)) {
    const key = prefix ? `${prefix}.${k}` : k;
    if (typeof v === 'string') out[key] = v;
    else flatten(v, key, out);
  }
  return out;
}

function unflatten(flat: Record<string, string>): Tree {
  const root: Tree = {};
  for (const [key, value] of Object.entries(flat)) {
    const parts = key.split('.');
    let node = root;
    for (const p of parts.slice(0, -1)) {
      if (typeof node[p] !== 'object') node[p] = {};
      node = node[p] as Tree;
    }
    node[parts[parts.length - 1]] = value;
  }
  return root;
}

// A translation is kept only if it still has every {{placeholder}} and tag.
function sameMarkers(source: string, translated: string) {
  const marks = (s: string) => (s.match(/\{\{[^}]+\}\}|<\/?\w+\/?>/g) ?? []).sort().join('|');
  return marks(source) === marks(translated);
}

function parseObject(text: string): Record<string, unknown> | null {
  const start = text.indexOf('{');
  const end = text.lastIndexOf('}');
  if (start < 0 || end <= start) return null;
  try {
    return JSON.parse(text.slice(start, end + 1));
  } catch {
    return null;
  }
}

export class ModelDownloadingError extends Error {}

export async function translateUi(
  code: string,
  onProgress: (done: number, total: number) => void,
  signal?: AbortSignal,
): Promise<Tree> {
  // Loaded here, not at the top: i18n starts before the API client exists.
  const { apiClient } = await import('@/api/client');
  const source = flatten(en as Tree);
  const keys = Object.keys(source);
  const target = languageName(code, 'en');
  const settings = await apiClient.getCaptureSettings().catch(() => null);
  const result: Record<string, string> = {};
  const total = Math.ceil(keys.length / BATCH);

  for (let i = 0; i < keys.length; i += BATCH) {
    if (signal?.aborted) throw new DOMException('Aborted', 'AbortError');
    // Short numeric ids keep the model from rewriting the keys.
    const chunk = keys.slice(i, i + BATCH);
    const payload = Object.fromEntries(chunk.map((k, j) => [String(j), source[k]]));
    const res = await apiClient.generateText({
      system:
        `Translate the JSON values from English to ${target} for the interface of a voice app. ` +
        'Keep the keys, every {{placeholder}}, every <tag> and the word Tunebox unchanged. ' +
        'Reply with the JSON object only.',
      prompt: JSON.stringify(payload),
      model_size: settings?.llm_model,
      max_tokens: 4096,
      temperature: 0.2,
    });
    if ('downloading' in res) throw new ModelDownloadingError(res.message);
    const out = parseObject(res.text) ?? {};
    chunk.forEach((k, j) => {
      const t = out[String(j)];
      result[k] = typeof t === 'string' && t.trim() && sameMarkers(source[k], t) ? t : source[k];
    });
    onProgress(i / BATCH + 1, total);
  }

  const tree = unflatten(result);
  try {
    localStorage.setItem(CACHE_PREFIX + code, JSON.stringify(tree));
  } catch {
    // Storage full: the translation still applies for this session.
  }
  return tree;
}
