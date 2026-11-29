import { NextResponse, type NextRequest } from 'next/server';
import crypto from 'node:crypto';

export async function GET(request: NextRequest) {
  const clientId = process.env.GOOGLE_CLIENT_ID;
  const origin = request.nextUrl.origin;

  if (!clientId) {
    return NextResponse.redirect(`${origin}/?error=auth`);
  }

  const state = crypto.randomBytes(24).toString('hex');
  const rawNonce = crypto.randomBytes(24).toString('base64url');
  const hashedNonce = crypto
    .createHash('sha256')
    .update(rawNonce)
    .digest('hex');

  const googleAuthUrl = new URL('https://accounts.google.com/o/oauth2/v2/auth');
  googleAuthUrl.searchParams.set('client_id', clientId);
  googleAuthUrl.searchParams.set(
    'redirect_uri',
    `${origin}/api/auth/google/callback`,
  );
  googleAuthUrl.searchParams.set('response_type', 'code');
  googleAuthUrl.searchParams.set('scope', 'openid email profile');
  googleAuthUrl.searchParams.set('state', state);
  googleAuthUrl.searchParams.set('nonce', hashedNonce);
  googleAuthUrl.searchParams.set('prompt', 'select_account');

  const isHttps = origin.startsWith('https://');
  const response = NextResponse.redirect(googleAuthUrl.toString());

  response.cookies.set('google_oauth_state', state, {
    httpOnly: true,
    secure: isHttps,
    sameSite: 'lax',
    path: '/',
    maxAge: 600,
  });
  response.cookies.set('google_oauth_nonce', rawNonce, {
    httpOnly: true,
    secure: isHttps,
    sameSite: 'lax',
    path: '/',
    maxAge: 600,
  });

  return response;
}
