import { NextRequest } from 'next/server';
import { proxyToAdstack } from '../../../../lib/lumina-ads-proxy';

export const dynamic = 'force-dynamic';

export async function GET(req: NextRequest) {
  return proxyToAdstack(req, '/v1/config?product=apex');
}
