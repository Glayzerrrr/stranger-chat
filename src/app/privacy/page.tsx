import type { Metadata } from 'next';
import Link from 'next/link';
import BrandLogo from '@/components/BrandLogo';

export const metadata: Metadata = {
  title: 'Privacy Policy — StrangerChat (ometalk.me)',
  description:
    'Detailed Privacy Policy explaining authentication data, ephemeral chat handling, report retention, third-party processors, and user controls on ometalk.me.',
};

const SECTIONS = [
  { id: 'overview', label: '1. Overview' },
  { id: 'data-collected', label: '2. Data Collected' },
  { id: 'not-collected', label: '3. Not Collected' },
  { id: 'how-used', label: '4. How We Use It' },
  { id: 'subprocessors', label: '5. Infrastructure' },
  { id: 'cookies', label: '6. Cookies' },
  { id: 'retention', label: '7. Retention' },
  { id: 'security', label: '8. Security' },
  { id: 'minors', label: '9. 18+ Policy' },
  { id: 'rights', label: '10. Your Controls' },
  { id: 'changes', label: '11. Updates' },
] as const;

export default function PrivacyPage() {
  return (
    <main className="min-h-[100dvh] bg-canvas px-4 py-10 text-[#f4f4f0] sm:px-6 sm:py-14">
      <div className="mx-auto max-w-3xl">
        {/* Top Bar */}
        <div className="mb-8 flex items-center justify-between gap-4">
          <Link
            href="/"
            className="inline-flex items-center gap-2.5 text-sm font-bold tracking-tight text-[#f4f4f0]"
          >
            <BrandLogo size={24} />
            StrangerChat
          </Link>
          <div className="flex items-center gap-3 text-xs">
            <Link
              href="/terms"
              className="text-zinc-400 transition-colors hover:text-white"
            >
              Terms &amp; Rules
            </Link>
            <Link
              href="/"
              className="rounded-lg border border-white/10 bg-surface-light px-3 py-1.5 font-medium text-zinc-200 transition-colors hover:border-white/20 hover:bg-surface-lighter"
            >
              Back
            </Link>
          </div>
        </div>

        {/* Document Card */}
        <article className="rounded-2xl border border-white/[0.08] bg-surface p-6 shadow-2xl sm:p-9">
          <div className="border-b border-white/[0.08] pb-6">
            <span className="font-mono text-[11px] uppercase tracking-wider text-zinc-500">
              Effective Date: November 29, 2026 &middot; ometalk.me
            </span>
            <h1 className="mt-2 text-2xl font-bold tracking-tight sm:text-3xl">
              Privacy Policy
            </h1>
            <p className="mt-3 text-sm leading-relaxed text-zinc-400">
              This Privacy Policy describes how StrangerChat (accessible at{' '}
              <span className="text-zinc-200">ometalk.me</span> and{' '}
              <span className="text-zinc-200">www.ometalk.me</span>) handles
              account, technical, and moderation information when you use the
              Service. By using the Service, you also agree to our{' '}
              <Link
                href="/terms"
                className="text-zinc-200 underline underline-offset-2 hover:text-white"
              >
                Terms of Service &amp; Community Rules
              </Link>
              .
            </p>

            {/* Quick Section Navigation */}
            <nav
              aria-label="Privacy sections"
              className="mt-5 flex flex-wrap gap-1.5"
            >
              {SECTIONS.map((sec) => (
                <a
                  key={sec.id}
                  href={`#${sec.id}`}
                  className="rounded-md border border-white/[0.07] bg-surface-light px-2.5 py-1 font-mono text-[11px] text-zinc-400 transition-colors hover:border-white/20 hover:text-zinc-200"
                >
                  {sec.label}
                </a>
              ))}
            </nav>
          </div>

          <div className="mt-7 space-y-8 text-sm leading-relaxed text-zinc-300">
            {/* 1 */}
            <section id="overview">
              <h2 className="text-base font-semibold text-[#f4f4f0]">
                1. Privacy Model Overview
              </h2>
              <p className="mt-2 text-zinc-400">
                StrangerChat is built to keep your real identity hidden from
                other chat users while still preventing automated spam and
                enforcing bans against abusive accounts. Strangers only see the
                text messages you explicitly type during a session — never your
                Google name, email address, or profile picture.
              </p>
            </section>

            {/* 2 */}
            <section id="data-collected">
              <h2 className="text-base font-semibold text-[#f4f4f0]">
                2. Information We Collect &amp; Process
              </h2>

              <div className="mt-3 space-y-4">
                <div className="rounded-xl border border-white/[0.06] bg-surface-light p-4">
                  <h3 className="text-xs font-semibold uppercase tracking-wider text-zinc-200">
                    A. Google Sign-In Account Data
                  </h3>
                  <p className="mt-1.5 text-xs leading-relaxed text-zinc-400">
                    When you authenticate using Google OAuth (requesting{' '}
                    <code className="rounded bg-black/40 px-1 py-0.5 font-mono text-[11px] text-zinc-300">
                      openid email profile
                    </code>
                    ), our authentication backend stores your Google email
                    address, display name / avatar URL metadata provided by
                    Google, a unique internal UUID, account creation timestamp,
                    and last sign-in timestamp. None of this is ever exposed to
                    other chat participants.
                  </p>
                </div>

                <div className="rounded-xl border border-white/[0.06] bg-surface-light p-4">
                  <h3 className="text-xs font-semibold uppercase tracking-wider text-zinc-200">
                    B. Account Moderation &amp; Queue State
                  </h3>
                  <p className="mt-1.5 text-xs leading-relaxed text-zinc-400">
                    Each account has a profile record tracking its suspension
                    status (<code className="font-mono text-zinc-300">is_banned</code>),
                    suspension reason (if banned), and cumulative report count.
                    While actively clicking <strong className="text-zinc-200">Start Chatting</strong>,
                    a temporary matchmaking queue row holds your user ID,
                    heartbeat timestamp, and temporary room pairing ID.
                  </p>
                </div>

                <div className="rounded-xl border border-white/[0.06] bg-surface-light p-4">
                  <h3 className="text-xs font-semibold uppercase tracking-wider text-zinc-200">
                    C. Chat Messages vs. Moderation Reports
                  </h3>
                  <p className="mt-1.5 text-xs leading-relaxed text-zinc-400">
                    Normal chat messages and typing indicators are relayed live
                    over ephemeral WebSocket broadcast channels and kept only in
                    the participants&apos; active browser memory — we do not
                    maintain a permanent message history database for ordinary
                    chats.{' '}
                    <strong className="text-zinc-200">
                      However, if either user submits a Report
                    </strong>
                    , the session&apos;s current chat log, room ID, reporter ID,
                    reported user ID, selected reason/notes, and timestamp are
                    saved in our database for safety review and ban enforcement.
                  </p>
                </div>

                <div className="rounded-xl border border-white/[0.06] bg-surface-light p-4">
                  <h3 className="text-xs font-semibold uppercase tracking-wider text-zinc-200">
                    D. Standard Server &amp; Network Metadata
                  </h3>
                  <p className="mt-1.5 text-xs leading-relaxed text-zinc-400">
                    Like all websites, our hosting and database infrastructure
                    automatically processes standard request metadata (such as
                    your IP address, approximate region/city routed by edge CDN,
                    HTTP headers, and browser/device User-Agent) in order to
                    deliver pages, maintain WebSocket connections, apply rate
                    limits, and defend against DDoS attacks.
                  </p>
                </div>
              </div>
            </section>

            {/* 3 */}
            <section id="not-collected">
              <h2 className="text-base font-semibold text-[#f4f4f0]">
                3. Information We Do Not Collect or Sell
              </h2>
              <ul className="mt-2.5 list-disc space-y-1.5 pl-5 text-zinc-400">
                <li>
                  We do <strong className="text-zinc-200">not</strong> request or
                  access your device camera, microphone, precise GPS location,
                  or contacts (explicitly disabled at the HTTP header level via{' '}
                  <code className="font-mono text-xs text-zinc-300">
                    Permissions-Policy
                  </code>
                  ).
                </li>
                <li>
                  We do <strong className="text-zinc-200">not</strong> embed
                  third-party advertising networks, cross-site behavioral ad
                  trackers, or social media pixels.
                </li>
                <li>
                  We <strong className="text-zinc-200">never</strong> sell, rent,
                  or trade user emails or chat logs to third parties or data
                  brokers.
                </li>
              </ul>
            </section>

            {/* 4 */}
            <section id="how-used">
              <h2 className="text-base font-semibold text-[#f4f4f0]">
                4. How We Use Information
              </h2>
              <p className="mt-2 text-zinc-400">
                We process data strictly for legitimate operational and safety
                purposes:
              </p>
              <ul className="mt-2.5 list-disc space-y-1.5 pl-5 text-zinc-400">
                <li>
                  Authenticating your Google sign-in and keeping your session
                  signed in across page loads.
                </li>
                <li>
                  Pairing active online users into real-time 1-on-1 rooms and
                  cleaning out inactive/disconnected browser tabs.
                </li>
                <li>
                  Detecting spam, stripping unauthorized URLs client-side,
                  investigating abuse reports, and enforcing permanent account
                  bans.
                </li>
                <li>
                  Maintaining infrastructure stability, error diagnostics, and
                  protection against network or automated abuse.
                </li>
              </ul>
            </section>

            {/* 5 */}
            <section id="subprocessors">
              <h2 className="text-base font-semibold text-[#f4f4f0]">
                5. Third-Party Infrastructure Providers
              </h2>
              <p className="mt-2 text-zinc-400">
                To run the Service without managing physical servers, we rely on
                reputable cloud providers acting as infrastructure processors:
              </p>
              <ul className="mt-2.5 list-disc space-y-1.5 pl-5 text-zinc-400">
                <li>
                  <strong className="text-zinc-200">Google OAuth:</strong>{' '}
                  Verifies your Google account identity during sign-in (subject
                  to Google&apos;s Privacy Policy).
                </li>
                <li>
                  <strong className="text-zinc-200">Supabase:</strong> Provides
                  PostgreSQL database storage, user authentication, and WebSocket
                  Realtime channels/presence.
                </li>
                <li>
                  <strong className="text-zinc-200">Vercel:</strong> Hosts the
                  Next.js application, handles server-side routes, serves CDN
                  assets, and provides edge DDoS mitigation.
                </li>
                <li>
                  <strong className="text-zinc-200">Namecheap:</strong> Provides
                  DNS routing for <span className="text-zinc-200">ometalk.me</span>.
                </li>
              </ul>
            </section>

            {/* 6 */}
            <section id="cookies">
              <h2 className="text-base font-semibold text-[#f4f4f0]">
                6. Cookies &amp; Session Storage
              </h2>
              <p className="mt-2 text-zinc-400">
                We use only essential cookies required for authentication and
                security:
              </p>
              <ul className="mt-2.5 list-disc space-y-1.5 pl-5 text-zinc-400">
                <li>
                  <strong className="text-zinc-200">
                    Authentication Session Cookies:
                  </strong>{' '}
                  Set by Supabase SSR to verify that you are signed in and check
                  account ban status on the server.
                </li>
                <li>
                  <strong className="text-zinc-200">
                    Temporary OAuth Security Cookies:
                  </strong>{' '}
                  Short-lived <code className="font-mono text-xs text-zinc-300">HttpOnly</code>{' '}
                  <code className="font-mono text-xs text-zinc-300">google_oauth_state</code>{' '}
                  and <code className="font-mono text-xs text-zinc-300">google_oauth_nonce</code>{' '}
                  cookies (10-minute max lifetime, deleted immediately after login)
                  used strictly to prevent CSRF and token replay attacks.
                </li>
              </ul>
            </section>

            {/* 7 */}
            <section id="retention">
              <h2 className="text-base font-semibold text-[#f4f4f0]">
                7. Data Retention
              </h2>
              <ul className="mt-2.5 list-disc space-y-1.5 pl-5 text-zinc-400">
                <li>
                  <strong className="text-zinc-200">Unreported Chats:</strong>{' '}
                  Zero persistent database retention — messages disappear from
                  memory as soon as the session ends or the tab closes.
                </li>
                <li>
                  <strong className="text-zinc-200">Matchmaking Queue:</strong>{' '}
                  Removed immediately upon pairing, ending a search, or
                  automatically purged after ~25 seconds of inactivity.
                </li>
                <li>
                  <strong className="text-zinc-200">
                    Accounts, Reports &amp; Bans:
                  </strong>{' '}
                  Authentication records and active profile statuses remain
                  stored while your account exists. Submitted report transcripts
                  and suspension records may be retained as long as necessary for
                  moderation audits, safety, ban enforcement, or legal
                  compliance.
                </li>
              </ul>
            </section>

            {/* 8 */}
            <section id="security">
              <h2 className="text-base font-semibold text-[#f4f4f0]">
                8. Security Practices
              </h2>
              <p className="mt-2 text-zinc-400">
                We implement practical technical safeguards to protect stored
                account and moderation records, including HTTPS/TLS encryption
                in transit, PostgreSQL Row-Level Security (RLS) restricting users
                from accessing other accounts&apos; rows, parameterized server
                functions, <code className="font-mono text-xs text-zinc-300">HttpOnly</code>{' '}
                OAuth state cookies, and HTTP security headers (clickjacking
                protection, MIME-sniffing prevention, and strict referrer
                policies). However, no online service or transmission over the
                internet is 100% immune to security incidents, and we cannot
                guarantee absolute security.
              </p>
            </section>

            {/* 9 */}
            <section id="minors">
              <h2 className="text-base font-semibold text-[#f4f4f0]">
                9. Children&apos;s Privacy (18+ Only)
              </h2>
              <p className="mt-2 text-zinc-400">
                The Service is strictly restricted to individuals aged{' '}
                <strong className="text-zinc-200">18 or older</strong>. We do
                not knowingly collect or retain personal data from anyone under
                18. If we learn that a person under 18 has registered an account,
                we will suspend access and take prompt steps to remove their
                account data unless retention is required by law or for safety
                enforcement.
              </p>
            </section>

            {/* 10 */}
            <section id="rights">
              <h2 className="text-base font-semibold text-[#f4f4f0]">
                10. Your Controls, Access &amp; Deletion Requests
              </h2>
              <ul className="mt-2.5 list-disc space-y-1.5 pl-5 text-zinc-400">
                <li>
                  You can sign out at any time using the{' '}
                  <strong className="text-zinc-200">Sign out</strong> button, and
                  you can revoke StrangerChat&apos;s Google OAuth access at any
                  time via your Google Account permissions page.
                </li>
                <li>
                  Depending on your local privacy laws, you may request access
                  to or deletion of your personal account record. Please note
                  that minimal identifiers or moderation records associated with
                  an active ban or abuse report may be preserved where
                  legally permitted to prevent ban evasion and protect users.
                </li>
              </ul>
            </section>

            {/* 11 */}
            <section id="changes">
              <h2 className="text-base font-semibold text-[#f4f4f0]">
                11. Changes to This Privacy Policy
              </h2>
              <p className="mt-2 text-zinc-400">
                We may update this Privacy Policy as the Service evolves. Any
                revisions will be reflected on this page with an updated
                Effective Date, and your continued use of{' '}
                <span className="text-zinc-200">ometalk.me</span> after updates
                takes effect indicates your acceptance of the updated policy.
              </p>
            </section>
          </div>
        </article>
      </div>
    </main>
  );
}
