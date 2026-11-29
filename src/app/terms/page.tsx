import type { Metadata } from 'next';
import Link from 'next/link';

export const metadata: Metadata = {
  title: 'Terms of Service & Rules — StrangerChat',
  description: 'Terms of Service, age requirement, and community rules for ometalk.me.',
};

export default function TermsPage() {
  return (
    <main className="min-h-[100dvh] bg-canvas px-4 py-10 text-[#f4f4f0] sm:px-6 sm:py-14">
      <div className="mx-auto max-w-2xl">
        <div className="mb-8 flex items-center justify-between gap-4">
          <Link
            href="/"
            className="inline-flex items-center gap-2 text-sm font-bold tracking-tight text-[#f4f4f0]"
          >
            <span className="h-2.5 w-2.5 rounded-sm bg-accent" />
            StrangerChat
          </Link>
          <div className="flex items-center gap-3 text-xs">
            <Link href="/privacy" className="text-zinc-400 hover:text-white">
              Privacy Policy
            </Link>
            <Link
              href="/"
              className="rounded-lg border border-white/10 bg-surface-light px-3 py-1.5 font-medium text-zinc-200 hover:bg-surface-lighter"
            >
              Back
            </Link>
          </div>
        </div>

        <div className="rounded-2xl border border-white/[0.08] bg-surface p-6 sm:p-8">
          <span className="font-mono text-[11px] uppercase tracking-wider text-zinc-500">
            Last Updated: November 29, 2026
          </span>
          <h1 className="mt-2 text-2xl font-bold tracking-tight sm:text-3xl">
            Terms of Service &amp; Community Rules
          </h1>
          <p className="mt-3 text-sm leading-relaxed text-zinc-400">
            By accessing or using this platform (including{' '}
            <span className="text-zinc-200">ometalk.me</span>), you agree to
            follow these rules and terms. If you do not agree, do not use the
            service.
          </p>

          <div className="mt-7 space-y-6 text-sm leading-relaxed text-zinc-300">
            <section>
              <h2 className="text-base font-semibold text-[#f4f4f0]">
                1. Age Requirement (18+ Only)
              </h2>
              <p className="mt-1.5 text-zinc-400">
                You must be at least <strong className="text-zinc-200">18 years old</strong>{' '}
                to use this service. By signing in and using the chat, you
                confirm that you meet this age requirement. Accounts suspected of
                belonging to minors will be suspended immediately.
              </p>
            </section>

            <section>
              <h2 className="text-base font-semibold text-[#f4f4f0]">
                2. Zero Tolerance for Hate Speech &amp; Abuse
              </h2>
              <p className="mt-1.5 text-zinc-400">
                Any form of hate speech, slurs, harassment, threats, bullying,
                doxxing, sexually explicit content, non-consensual behavior, spam,
                scams, or illegal activity is strictly prohibited and will not be
                tolerated.
              </p>
            </section>

            <section>
              <h2 className="text-base font-semibold text-[#f4f4f0]">
                3. Reporting &amp; Account Suspensions
              </h2>
              <p className="mt-1.5 text-zinc-400">
                Our Report button helps keep the community safe. When you report a
                user, the messages from that chat session are submitted for
                moderation review. Accounts that receive multiple reports or
                violate these rules are subject to automatic or manual permanent
                suspension of their Google sign-in access.
              </p>
            </section>

            <section>
              <h2 className="text-base font-semibold text-[#f4f4f0]">
                4. Do Not Share Personal Information
              </h2>
              <p className="mt-1.5 text-zinc-400">
                You are chatting with unverified strangers. Never share personal
                details such as your real name, phone number, address, school or
                workplace, social media accounts, passwords, or financial
                information.
              </p>
            </section>

            <section>
              <h2 className="text-base font-semibold text-[#f4f4f0]">
                5. Moving to External Services (Disclaimer)
              </h2>
              <p className="mt-1.5 text-zinc-400">
                If you voluntarily choose to move a conversation to an external
                platform, app, or website (such as Instagram, Discord, Snapchat,
                WhatsApp, Telegram, or any third-party link), you do so{' '}
                <strong className="text-zinc-200">entirely at your own risk</strong>.
                We do not control external platforms and are not responsible or
                liable for any interactions, damages, fraud, or events that
                occur outside this website.
              </p>
            </section>

            <section>
              <h2 className="text-base font-semibold text-[#f4f4f0]">
                6. No Warranties &amp; Limitation of Liability
              </h2>
              <p className="mt-1.5 text-zinc-400">
                This service is provided &ldquo;as is&rdquo; without warranties
                of any kind. We do not pre-screen messages in real time and are
                not liable for user-generated content or the conduct of other
                users. You may end or skip any conversation immediately at any
                time.
              </p>
            </section>
          </div>
        </div>
      </div>
    </main>
  );
}
