import { NextRequest, NextResponse } from 'next/server';
import { decrypt, encrypt } from '@/lib/auth';
import { prisma } from '@/lib/prisma';

export async function middleware(request: NextRequest) {
  const session = request.cookies.get('session')?.value;

  // Paths that require authentication
  const protectedPaths = ['/dashboard', '/workouts', '/nutrition', '/journal', '/habits', '/admin'];
  const isProtected = protectedPaths.some(path => request.nextUrl.pathname.startsWith(path));

  if (isProtected) {
    if (!session) {
      return NextResponse.redirect(new URL('/login', request.url));
    }

    try {
      const payload = await decrypt(session);

      // Dynamic Check: Fetch latest status from DB if it's a critical pro/admin route
      // To optimize, we only do this for pro/admin features, not every dashboard view
      const criticalPaths = ['/workouts', '/nutrition', '/admin'];
      const isCritical = criticalPaths.some(path => request.nextUrl.pathname.startsWith(path));

      let user = payload.user;

      if (isCritical) {
          const dbUser = await prisma.user.findUnique({ where: { id: payload.user.id } });
          if (dbUser) {
              user = {
                  id: dbUser.id,
                  email: dbUser.email,
                  username: dbUser.username,
                  isPro: dbUser.isPro,
                  isAdmin: dbUser.isAdmin
              };
              // Update session if status changed
              if (dbUser.isPro !== payload.user.isPro || dbUser.isAdmin !== payload.user.isAdmin) {
                   const res = NextResponse.next();
                   const expires = new Date(Date.now() + 2 * 60 * 60 * 1000);
                   res.cookies.set('session', await encrypt({ user, expires }), { expires, httpOnly: true, path: '/' });
                   // Note: We might need to handle the redirect after updating the cookie in some cases
              }
          }
      }

      // Pro check
      const proPaths = ['/workouts', '/nutrition'];
      if (proPaths.some(path => request.nextUrl.pathname.startsWith(path)) && !user.isPro) {
        return NextResponse.redirect(new URL('/dashboard?pro=required', request.url));
      }

      // Admin check
      if (request.nextUrl.pathname.startsWith('/admin') && !user.isAdmin) {
        return NextResponse.redirect(new URL('/dashboard', request.url));
      }

    } catch (e) {
      console.error("Middleware Error:", e);
      return NextResponse.redirect(new URL('/login', request.url));
    }
  }

  const response = NextResponse.next();
  response.headers.set('X-Robust-System', 'Active');
  return response;
}

export const config = {
  matcher: ['/((?!api|_next/static|_next/image|favicon.ico).*)'],
};
