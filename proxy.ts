import { NextResponse } from "next/server";
import { NextRequest } from "next/server";
import { jwtVerify } from "jose";

export async function proxy(request: NextRequest) {
  const { pathname } = request.nextUrl;
  const token = request.cookies.get("access_token")?.value;

  const isAuthRoute = pathname.startsWith("/auth");
  const isDashboardRoute = pathname.startsWith("/") && !isAuthRoute;
  //jika users access route / dan belum login maka tendang
  if (isDashboardRoute) {
    if (!token) {
      return NextResponse.redirect(new URL("/auth/login", request.url));
    }
    try {
      await jwtVerify(token, new TextEncoder().encode(process.env.JWT_SECRET!));
    } catch (err) {
      const res = NextResponse.redirect(new URL("/auth/login", request.url));
      res.cookies.delete("access_token");
      return res;
    }
    return NextResponse.next();
  }
  //jika sudah ada token maka dia tidak boleh ke halaaman auth
  if (isAuthRoute) {
    if (token) {
      return NextResponse.redirect(new URL("/", request.url));
    }
  }

  return NextResponse.next();
}

export const config = {
  matcher: ["/((?!api|_next/static|_next/image|favicon.ico).*)"],
};
