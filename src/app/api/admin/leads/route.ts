import { NextResponse } from 'next/server';

export async function GET() {
  const r = await fetch(`${process.env.INSURIFY_API_BASE_URL}/website/leads`, {
    headers: { 'x-admin-token': process.env.BLOG_ADMIN_TOKEN || '' },
    cache: 'no-store',
  });
  const data = await r.json();
  return NextResponse.json(data);
}
