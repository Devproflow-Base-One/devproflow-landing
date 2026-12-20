import { NextRequest, NextResponse } from 'next/server';

// Same-origin proxy -> adstack /v1 (bearer stays server-side; browsers never
// see LUMINA_ADSTACK_SERVICE_TOKEN).
const ADSTACK_URL = () =>
  process.env.ADSTACK_INTERNAL_URL || 'https://adstack-lumina.devproflow.com';

const TOKEN = () => process.env.LUMINA_ADSTACK_SERVICE_TOKEN || '';

export async function proxyToAdstack(req: NextRequest, path: string): Promise<NextResponse> {
  const headers: Record<string, string> = {
    'Content-Type': 'application/json',
    'x-country': req.headers.get('cf-ipcountry') || req.headers.get('x-country') || '',
  };
  if (TOKEN()) headers.Authorization = `Bearer ${TOKEN()}`;
  const inm = req.headers.get('if-none-match');
  if (inm) headers['If-None-Match'] = inm;

  try {
    const upstream = await fetch(`${ADSTACK_URL()}${path}`, {
      method: req.method,
      headers,
      body: req.method === 'GET' ? undefined : await req.text(),
      signal: AbortSignal.timeout(2500),
      cache: 'no-store',
    });
    const body = await upstream.text();
    const res = new NextResponse(body, { status: upstream.status });
    res.headers.set('Content-Type', upstream.headers.get('content-type') || 'application/json');
    const etag = upstream.headers.get('etag');
    if (etag) res.headers.set('ETag', etag);
    return res;
  } catch {
    // Upstream down/timeout — 502 lets the SDK take its local fallback arm.
    return NextResponse.json({ ok: false, error: 'adstack unreachable' }, { status: 502 });
  }
}
