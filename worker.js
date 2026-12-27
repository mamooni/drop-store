const PUBLISH_KEY = 'LIVE-9K3F-7Q2M';
const DATA_KEY = 'site-data.json';
const GITHUB_REPO = 'mamooni/drop-store';
const GITHUB_BRANCH = 'main';
const GITHUB_FILE = 'site-data.json';

function json(body, status) {
  return new Response(JSON.stringify(body), {
    status: status || 200,
    headers: {
      'content-type': 'application/json; charset=utf-8',
      'cache-control': 'no-store',
      'access-control-allow-origin': '*',
      'access-control-allow-methods': 'GET,POST,OPTIONS',
      'access-control-allow-headers': 'content-type,x-publish-key,x-admin-pin'
    }
  });
}

function badData(text) {
  if (text.length > 6000000) return 'The store file is too large to publish.';
  let data = null;
  try { data = JSON.parse(text); } catch (error) { data = null; }
  if (!data || !data.catalog || !Array.isArray(data.catalog.categories)) {
    return 'The store file has no categories.';
  }
  return '';
}

async function pushToGitHub(env, text) {
  const token = env.GITHUB_TOKEN;
  if (!token) return { ok: false, error: 'Missing GITHUB_TOKEN on the server.' };

  const api = 'https://api.github.com/repos/' + GITHUB_REPO + '/contents/' + GITHUB_FILE;
  const headers = {
    'authorization': 'Bearer ' + token,
    'accept': 'application/vnd.github+json',
    'content-type': 'application/json',
    'user-agent': 'drop-store-save'
  };

  // Get current SHA (needed to update existing file).
  let sha = '';
  const head = await fetch(api + '?ref=' + encodeURIComponent(GITHUB_BRANCH), { headers });
  if (head.ok) {
    const info = await head.json().catch(() => ({}));
    sha = info && info.sha ? info.sha : '';
  }

  // GitHub Contents API expects base64 content.
  const bytes = new TextEncoder().encode(text);
  let binary = '';
  for (let i = 0; i < bytes.length; i += 0x8000) {
    binary += String.fromCharCode.apply(null, bytes.subarray(i, i + 0x8000));
  }
  const content = btoa(binary);

  const body = {
    message: 'Update store data from admin panel',
    content: content,
    branch: GITHUB_BRANCH
  };
  if (sha) body.sha = sha;

  const res = await fetch(api, { method: 'PUT', headers, body: JSON.stringify(body) });
  if (!res.ok) {
    const err = await res.json().catch(() => ({}));
    const msg = (err && err.message) ? err.message : ('GitHub error ' + res.status);
    return { ok: false, error: msg };
  }
  return { ok: true };
}

export default {
  async fetch(request, env) {
    const url = new URL(request.url);

    if (request.method === 'OPTIONS' && (url.pathname === '/api/site-data' || url.pathname === '/api/save')) {
      return json({ ok: true }, 200);
    }

    if (url.pathname === '/api/site-data') {
      if (request.method === 'GET') {
        if (!env.FILES) return json({}, 404);
        const object = await env.FILES.get(DATA_KEY);
        if (!object) return json({}, 404);
        return new Response(object.body, {
          headers: { 'content-type': 'application/json; charset=utf-8', 'cache-control': 'no-store', 'access-control-allow-origin': '*' }
        });
      }

      if (request.method === 'POST') {
        if (String(request.headers.get('x-publish-key') || '').trim().toUpperCase() !== PUBLISH_KEY) {
          return json({ error: 'Wrong publish key. Check the key and try again.' }, 403);
        }
        if (!env.FILES) return json({ error: 'The live site is not ready to receive content.' }, 500);
        const text = await request.text();
        const err = badData(text);
        if (err) return json({ error: err }, 400);
        await env.FILES.put(DATA_KEY, text, { httpMetadata: { contentType: 'application/json; charset=utf-8' } });
        return json({ ok: true });
      }

      return json({ error: 'Method not allowed.' }, 405);
    }

    // Save from admin panel: verify PIN, store, then push to GitHub so Render updates.
    if (url.pathname === '/api/save') {
      if (request.method !== 'POST') return json({ error: 'Method not allowed.' }, 405);
      const text = await request.text();
      const err = badData(text);
      if (err) return json({ error: err }, 400);
      const data = JSON.parse(text);
      const pin = String(request.headers.get('x-admin-pin') || '').trim();
      const expected = String((data.settings && data.settings.adminPin) || '1234').trim();
      if (!pin || pin !== expected) {
        return json({ error: 'Wrong admin PIN.' }, 403);
      }

      // Store in live FILES (if this worker has it) so the Freebuff copy updates now.
      if (env.FILES) {
        await env.FILES.put(DATA_KEY, text, { httpMetadata: { contentType: 'application/json; charset=utf-8' } });
      }

      // Push to GitHub so Render rebuilds from the new site-data.json.
      const gh = await pushToGitHub(env, text);
      if (!gh.ok) return json({ error: gh.error, savedToLive: !!env.FILES }, 500);

      return json({ ok: true, savedToGitHub: true, savedToLive: !!env.FILES });
    }

    return env.ASSETS.fetch(request);
  }
};
