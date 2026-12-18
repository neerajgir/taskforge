import { getSessionCookie } from "better-auth/cookies";
import { NextResponse, type NextRequest } from "next/server";

const publicPaths = ['/login', '/signup', '/forgot-password', '/reset-password']

export function proxy(request: NextRequest){
    const hasSessionCookie = getSessionCookie(request) !== null;
    const isPublicPath = publicPaths.includes(request.nextUrl.pathname);

    if(!hasSessionCookie && !isPublicPath){
        return NextResponse.redirect(new URL('/login', request.url))
    }
    return NextResponse.next();
}

export const config = {
  matcher: ["/((?!api|_next/static|_next/image|favicon.ico).*)"],
}