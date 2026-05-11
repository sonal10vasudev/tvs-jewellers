import { NextResponse } from 'next/server';
import { jwtVerify } from 'jose';

const secretKey = process.env.SESSION_SECRET || 'fallback-secret-change-this';
const encodedKey = new TextEncoder().encode(secretKey);

async function verifyToken(token) {
  try {
    const { payload } = await jwtVerify(token, encodedKey, { algorithms: ['HS256'] });
    return payload;
  } catch {
    return null;
  }
}

export async function middleware(request) {
  const { pathname } = request.nextUrl;

  // Protect /admin/* — allow /admin/login through
  if (pathname.startsWith('/admin') && pathname !== '/admin/login') {
    const adminToken = request.cookies.get('admin_session')?.value;
    const payload = adminToken ? await verifyToken(adminToken) : null;
    if (!payload || payload.role !== 'admin') {
      return NextResponse.redirect(new URL('/admin/login', request.url));
    }
  }

  // Protect /cart — redirect to login if no session
  if (pathname === '/cart') {
    const userToken = request.cookies.get('session')?.value;
    const payload = userToken ? await verifyToken(userToken) : null;
    if (!payload) {
      return NextResponse.redirect(new URL('/login?redirect=/cart', request.url));
    }
  }

  // Protect /api/admin/* routes
  if (pathname.startsWith('/api/admin')) {
    const adminToken = request.cookies.get('admin_session')?.value;
    const payload = adminToken ? await verifyToken(adminToken) : null;
    if (!payload || payload.role !== 'admin') {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }
  }

  return NextResponse.next();
}

export const config = {
  matcher: ['/admin/:path*', '/cart', '/api/admin/:path*'],
};
