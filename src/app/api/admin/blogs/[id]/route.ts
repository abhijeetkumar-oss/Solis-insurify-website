// import { NextResponse } from 'next/server';

// export async function PATCH(req: Request, { params }: { params: { id: string } }) {
//   const body = await req.formData();
//   const r = await fetch(`${process.env.INSURIFY_API_BASE_URL}/website/blogs/${params.id}`, {
//     method: 'PATCH',
//     headers: { 'x-admin-token': process.env.BLOG_ADMIN_TOKEN || '' },
//     body,
//   });
//   const data = await r.json();
//   return NextResponse.json(data, { status: r.status });
// }

// export async function DELETE(req: Request, { params }: { params: { id: string } }) {
//   const r = await fetch(`${process.env.INSURIFY_API_BASE_URL}/website/blogs/${params.id}`, {
//     method: 'DELETE',
//     headers: { 'x-admin-token': process.env.BLOG_ADMIN_TOKEN || '' },
//   });
//   if (r.ok) return NextResponse.json({ ok: true });
//   const data = await r.json();
//   return NextResponse.json(data, { status: r.status });
// }



import { NextResponse } from 'next/server';

export async function PATCH(
  req: Request,
  context: { params: Promise<{ id: string }> }
) {
  const { id } = await context.params;
  const body = await req.formData();

  const r = await fetch(`${process.env.INSURIFY_API_BASE_URL}/website/blogs/${id}`, {
    method: 'PATCH',
    headers: { 'x-admin-token': process.env.BLOG_ADMIN_TOKEN || '' },
    body,
  });

  const data = await r.json();
  return NextResponse.json(data, { status: r.status });
}

export async function DELETE(
  req: Request,
  context: { params: Promise<{ id: string }> }
) {
  const { id } = await context.params;

  const r = await fetch(`${process.env.INSURIFY_API_BASE_URL}/website/blogs/${id}`, {
    method: 'DELETE',
    headers: { 'x-admin-token': process.env.BLOG_ADMIN_TOKEN || '' },
  });

  if (r.ok) {
    return NextResponse.json({ ok: true });
  }

  const data = await r.json();
  return NextResponse.json(data, { status: r.status });
}
