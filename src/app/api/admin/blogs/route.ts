import { NextResponse } from 'next/server';

function requireEnv(name: string) {
  const v = process.env[name];
  if (!v) throw new Error(`${name} is not set`);
  return v;
}

function apiBase() {
  const base = requireEnv('INSURIFY_API_BASE_URL').replace(/\/+$/, '');
  if (!/^https?:\/\//i.test(base)) throw new Error('INSURIFY_API_BASE_URL must include http(s)://');
  return base;
}

export async function POST(req: Request) {
  const body = await req.formData(); // text fields + multiple files

  const r = await fetch(`${apiBase()}/website/blogs`, {
    method: 'POST',
    headers: {
      'x-admin-token': process.env.BLOG_ADMIN_TOKEN || '',
      // DO NOT set Content-Type for FormData; fetch will add the boundary.
    },
    body,
  });

  if (r.ok) return NextResponse.json(await r.json());
  return NextResponse.json(await r.json().catch(() => ({})), { status: r.status });
}

export async function GET() {
  const r = await fetch(`${apiBase()}/website/blogs/all`, {
    headers: { 'x-admin-token': process.env.BLOG_ADMIN_TOKEN || '' },
    cache: 'no-store',
  });
  return NextResponse.json(await r.json(), { status: r.status });
}

export async function DELETE(req: Request) {
  const { searchParams } = new URL(req.url);
  const id = searchParams.get('id');
  if (!id) return NextResponse.json({ message: 'Missing id' }, { status: 400 });

  const r = await fetch(`${apiBase()}/website/blogs/${id}`, {
    method: 'DELETE',
    headers: { 'x-admin-token': process.env.BLOG_ADMIN_TOKEN || '' },
  });
  return NextResponse.json(await r.json().catch(() => ({})), { status: r.status });
}

export async function PATCH(req: Request) {
  const { searchParams } = new URL(req.url);
  const id = searchParams.get('id');

  const body = await req.formData();

  const r = await fetch(`${process.env.INSURIFY_API_BASE_URL}/website/blogs/${id}`, {
    method: 'PATCH',
    headers: {
      'x-admin-token': process.env.BLOG_ADMIN_TOKEN || '',
    },
    body,
  });

  const data = await r.json();
  return Response.json(data, { status: r.status });
}
