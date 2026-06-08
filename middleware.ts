import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";

export function middleware(request: NextRequest) {
  const role = request.cookies.get("role")?.value?.toLowerCase();

  const pathname = request.nextUrl.pathname;

  /*
    |--------------------------------------------------------------------------
    | PROTECTED ROUTES
    |--------------------------------------------------------------------------
    */

  const protectedRoutes = [
    "/doctor-dashboard",
    "/appointments",
    "/my-patients",
    "/schedule-timings",
    "/invoices",
    "/doctor-profile",
    "/doctor-change-password",
    "/doctor-schedules",
    
  ];

  /*
  |--------------------------------------------------------------------------
  | Routes accessible for ANY logged-in user
  |--------------------------------------------------------------------------
  */

  const loginRequiredRoutes = [
    "/chat",
  ];

  /*
    |--------------------------------------------------------------------------
    | CHECK PROTECTED ROUTES
    |--------------------------------------------------------------------------
    */

  if (protectedRoutes.includes(pathname)) {
    // Not logged in
    if (!role) {
      return NextResponse.redirect(new URL("/login", request.url));
    }

    // Allow only admin OR doctor
    if (role !== "admin" && role !== "doctor") {
      return NextResponse.redirect(new URL("/unauthorized", request.url));
    }
  }

  /*
  |--------------------------------------------------------------------------
  | Any logged-in user routes
  |--------------------------------------------------------------------------
  */

  if (loginRequiredRoutes.includes(pathname)) {
    if (!role) {
      return NextResponse.redirect(new URL("/login", request.url));
    }
  }

  return NextResponse.next();
}

export const config = {
  matcher: [
    "/doctor-dashboard",
    "/doctor-schedules",
    "/appointments",
    "/my-patients",
    "/schedule-timings",
    "/invoices",
    "/doctor-profile",
    "/doctor-change-password",                                                             
    "/chat",
  ],
};
