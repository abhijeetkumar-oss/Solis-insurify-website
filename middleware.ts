import { NextResponse } from 'next/server';
import type { NextRequest } from 'next/server';

export function middleware(req: NextRequest) {
  const { pathname } = req.nextUrl;
  const cookie = req.cookies.get('admin_auth');

  // 🚫 Skip protection for login page
  if (pathname.startsWith('/admin/login')) {
    return NextResponse.next();
  }

  // ✅ Protect all other /admin routes
  if (pathname.startsWith('/admin')) {
    if (!cookie || cookie.value !== 'ok') {
      const url = new URL('/admin/login', req.url);
      return NextResponse.redirect(url);
    }
  }

  return NextResponse.next();
}

export const config = {
  matcher: ['/admin/:path*'],
};
