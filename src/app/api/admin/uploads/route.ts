// src/app/api/admin/uploads/route.ts
import { NextResponse } from 'next/server';

export async function POST(req: Request) {
  const body = await req.formData();
  const file = body.get('file') as File | null;
  if (!file) return NextResponse.json({ message: 'No file' }, { status: 400 });

  // Forward to your backend uploader OR to S3 directly.
  const r = await fetch(`${process.env.INSURIFY_API_BASE_URL}/website/uploads`, {
    method: 'POST',
    headers: { 'x-admin-token': process.env.BLOG_ADMIN_TOKEN || '' },
    body: body, // if backend accepts 'file'
  });
  const data = await r.json();
  return NextResponse.json(data, { status: r.status });
}
