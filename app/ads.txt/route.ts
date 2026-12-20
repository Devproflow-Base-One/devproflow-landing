export const dynamic = 'force-dynamic';

// ads.txt is served by the central adstack (public endpoint, no bearer).
const ADSTACK = process.env.ADSTACK_INTERNAL_URL || 'https://adstack-lumina.devproflow.com';

export async function GET() {
  const res = await fetch(`${ADSTACK}/ads.txt?product=apex`, { cache: 'no-store' });
  const body = await res.text();
  return new Response(body, {
    headers: {
      'Content-Type': 'text/plain; charset=utf-8',
      'Cache-Control': 'public, max-age=3600',
    },
  });
}
