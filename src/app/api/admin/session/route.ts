import { NextResponse } from 'next/server';

export async function POST(req: Request) {
  const { password } = await req.json();

  if (password === process.env.ADMIN_DASHBOARD_PASSWORD) {
    const res = NextResponse.json({ ok: true });

    // ✅ set cookie on the response (not via cookies().set)
   res.cookies.set({
  name: 'admin_auth',
  value: 'ok',
  httpOnly: true,
  secure: process.env.NODE_ENV === 'production',
  sameSite: 'lax',
  path: '/admin',            // or '/' if you want it site‑wide
  maxAge: 60 * 60 * 8,       // optional: 8h session
});


    return res;
  }

  return NextResponse.json({ ok: false }, { status: 401 });
}


export async function DELETE() {
  const res = NextResponse.json({ ok: true });
  res.cookies.set({
    name: 'admin_auth',
    value: '',
    maxAge: 0,
    path: '/',
  });
  return res;
}
