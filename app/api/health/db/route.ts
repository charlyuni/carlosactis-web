import { NextResponse } from 'next/server';

export const runtime = 'nodejs';
export const dynamic = 'force-dynamic';

// Read-only connectivity probe. No credentials, table rows or errors returned to clients.
export async function GET() {
  const url = process.env.SUPABASE_URL;
  const key = process.env.SUPABASE_SECRET_KEY;

  if (!url || !key) {
    return NextResponse.json({ status: 'unavailable' }, { status: 503, headers: { 'Cache-Control': 'no-store' } });
  }

  try {
    const base = new URL(url);
    if (base.protocol !== 'https:' || base.hostname !== 'rrkyecxxjbzrpsyxiebr.supabase.co') {
      return NextResponse.json({ status: 'unavailable' }, { status: 503, headers: { 'Cache-Control': 'no-store' } });
    }
    const response = await fetch(new URL('/rest/v1/leads?select=id&limit=0', base), {
      method: 'GET',
      headers: { apikey: key, Accept: 'application/json' },
      cache: 'no-store',
      signal: AbortSignal.timeout(6000),
    });
    return NextResponse.json(
      { status: response.ok ? 'ok' : 'unavailable' },
      { status: response.ok ? 200 : 503, headers: { 'Cache-Control': 'no-store' } },
    );
  } catch {
    return NextResponse.json({ status: 'unavailable' }, { status: 503, headers: { 'Cache-Control': 'no-store' } });
  }
}
