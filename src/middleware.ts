import { NextRequest, NextResponse } from 'next/server';
import type { UserRole } from '@shared/types/shared.types';

// Routes accessible only by sales_manager
const MANAGER_ONLY_PREFIXES = [
  '/calls/search',
  '/calls/translator',
  '/calls/transcriber',
  '/revenue',
  '/deal-drivers',
  '/ai-deep-researcher',
  '/ai-revenue-predictor',
  '/data-cloud',
];

// Routes accessible only by sales_rep
const REP_ONLY_PREFIXES = [
  '/training',
  '/topics',
  '/trackers',
  '/forecast-boards',
];

function getRole(req: NextRequest): UserRole {
  const raw = req.cookies.get('user_role')?.value;
  return raw === 'sales_manager' ? 'sales_manager' : 'sales_rep';
}

export function middleware(request: NextRequest) {
  const { pathname } = request.nextUrl;
  const role = getRole(request);

  const isManagerOnly = MANAGER_ONLY_PREFIXES.some((p) => pathname.startsWith(p));
  const isRepOnly = REP_ONLY_PREFIXES.some((p) => pathname.startsWith(p));

  if (isManagerOnly && role !== 'sales_manager') {
    return NextResponse.redirect(new URL('/engage', request.url));
  }

  if (isRepOnly && role !== 'sales_rep') {
    return NextResponse.redirect(new URL('/engage', request.url));
  }

  return NextResponse.next();
}

export const config = {
  matcher: ['/((?!_next/static|_next/image|favicon.ico|api/).*)'],
};
