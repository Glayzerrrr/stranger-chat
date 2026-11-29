import { createServerClient, type CookieOptions } from '@supabase/ssr';
import { cookies } from 'next/headers';
import { NextResponse, type NextRequest } from 'next/server';

export async function GET(request: NextRequest) {
  const { searchParams, origin } = request.nextUrl;
  const code = searchParams.get('code');
  const state = searchParams.get('state');
  const oauthError = searchParams.get('error');

  const cookieStore = cookies();
  const expectedState = cookieStore.get('google_oauth_state')?.value;
  const rawNonce = cookieStore.get('google_oauth_nonce')?.value;

  const failRedirect = () => {
    const res = NextResponse.redirect(`${origin}/?error=auth`);
    res.cookies.delete('google_oauth_state');
    res.cookies.delete('google_oauth_nonce');
    return res;
  };

  if (
    oauthError ||
    !code ||
    !state ||
    !expectedState ||
    state !== expectedState ||
    !rawNonce
  ) {
    return failRedirect();
  }

  const clientId = process.env.GOOGLE_CLIENT_ID;
  const clientSecret = process.env.GOOGLE_CLIENT_SECRET;

  if (!clientId || !clientSecret) {
    return failRedirect();
  }

  try {
    const tokenRes = await fetch('https://oauth2.googleapis.com/token', {
      method: 'POST',
      headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
      body: new URLSearchParams({
        code,
        client_id: clientId,
        client_secret: clientSecret,
        redirect_uri: `${origin}/api/auth/google/callback`,
        grant_type: 'authorization_code',
      }),
    });

    if (!tokenRes.ok) {
      console.error('Google token exchange failed:', await tokenRes.text());
      return failRedirect();
    }

    const tokenData = (await tokenRes.json()) as { id_token?: string };
    if (!tokenData.id_token) {
      console.error('No id_token in Google token response');
      return failRedirect();
    }

    const cookiesToSetLater: {
      name: string;
      value: string;
      options: CookieOptions;
    }[] = [];

    const supabase = createServerClient(
      process.env.NEXT_PUBLIC_SUPABASE_URL!,
      process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!,
      {
        cookies: {
          getAll() {
            return cookieStore.getAll();
          },
          setAll(
            cookiesToSet: {
              name: string;
              value: string;
              options: CookieOptions;
            }[],
          ) {
            cookiesToSet.forEach(({ name, value, options }) => {
              cookieStore.set(name, value, options);
              cookiesToSetLater.push({ name, value, options });
            });
          },
        },
      },
    );

    const { error: signInError } = await supabase.auth.signInWithIdToken({
      provider: 'google',
      token: tokenData.id_token,
      nonce: rawNonce,
    });

    if (signInError) {
      console.error('Supabase signInWithIdToken error:', signInError);
      return failRedirect();
    }

    const response = NextResponse.redirect(`${origin}/chat`);
    response.cookies.delete('google_oauth_state');
    response.cookies.delete('google_oauth_nonce');
    cookiesToSetLater.forEach(({ name, value, options }) => {
      response.cookies.set(name, value, options);
    });
    return response;
  } catch (err) {
    console.error('Unexpected Google OAuth callback error:', err);
    return failRedirect();
  }
}
