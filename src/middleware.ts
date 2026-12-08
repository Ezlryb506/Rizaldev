import { NextResponse } from 'next/server';
import type { NextRequest } from 'next/server';

// Middleware: sinkronkan bahasa (query ?lang, cookie, Accept-Language) ke request header `x-lang`
// agar SSR & bot pencari langsung menerima HTML dengan lang yang tepat pada hit pertama.
export function middleware(req: NextRequest) {
  const url = req.nextUrl;
  const urlLang = url.searchParams.get('lang');
  const cookieLang = req.cookies.get('lang')?.value;

  let resolvedLang: 'en' | 'id';
  let shouldSetCookie = false;

  if (urlLang === 'en' || urlLang === 'id') {
    resolvedLang = urlLang;
    shouldSetCookie = cookieLang !== urlLang;
  } else if (cookieLang === 'en' || cookieLang === 'id') {
    resolvedLang = cookieLang;
  } else {
    const accept = (req.headers.get('accept-language') || '').toLowerCase();
    resolvedLang = accept.startsWith('id') ? 'id' : 'en';
    shouldSetCookie = true;
  }

  const requestHeaders = new Headers(req.headers);
  requestHeaders.set('x-lang', resolvedLang);

  const res = NextResponse.next({
    request: { headers: requestHeaders },
  });

  if (shouldSetCookie) {
    res.cookies.set('lang', resolvedLang, {
      path: '/',
      maxAge: 60 * 60 * 24 * 365,
      sameSite: 'lax',
    });
  }

  return res;
}

export const config = {
  matcher: [
    '/((?!api|_next/static|_next/image|favicon.ico|robots.txt|sitemap.xml|opengraph-image|manifest.webmanifest|llms.txt|images|.*\\..*).*)',
  ],
};
