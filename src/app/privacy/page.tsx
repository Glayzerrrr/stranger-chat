import type { Metadata } from 'next';
import Link from 'next/link';

export const metadata: Metadata = {
  title: 'Privacy Policy — StrangerChat',
  description: 'How account and moderation data is handled on ometalk.me.',
};

export default function PrivacyPage() {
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
            <Link href="/terms" className="text-zinc-400 hover:text-white">
              Terms &amp; Rules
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
            Privacy Policy
          </h1>
          <p className="mt-3 text-sm leading-relaxed text-zinc-400">
            This policy explains what limited information is collected when you
            use <span className="text-zinc-200">ometalk.me</span> and how it is
            used.
          </p>

          <div className="mt-7 space-y-6 text-sm leading-relaxed text-zinc-300">
            <section>
              <h2 className="text-base font-semibold text-[#f4f4f0]">
                1. Google Sign-In Information
              </h2>
              <p className="mt-1.5 text-zinc-400">
                When you sign in with Google, our authentication provider
                (Supabase) receives your Google email address, basic profile
                metadata, and unique user identifier. This is used strictly to
                verify accounts, maintain sessions, and enforce bans. Your
                email, name, and profile photo are{' '}
                <strong className="text-zinc-200">never</strong> shown to the
                strangers you chat with.
              </p>
            </section>

            <section>
              <h2 className="text-base font-semibold text-[#f4f4f0]">
                2. Chat Messages &amp; Reports
              </h2>
              <p className="mt-1.5 text-zinc-400">
                Chat messages are transmitted live between paired users and are
                not permanently saved in a chat history database.{' '}
                <strong className="text-zinc-200">Exception:</strong> if either
                participant clicks <strong className="text-zinc-200">Report</strong>,
                the transcript of that session is saved in our moderation logs
                for safety review and ban enforcement.
              </p>
            </section>

            <section>
              <h2 className="text-base font-semibold text-[#f4f4f0]">
                3. Cookies &amp; Hosting Infrastructure
              </h2>
              <p className="mt-1.5 text-zinc-400">
                We use essential session cookies to keep you signed in and
                protect OAuth redirects. Standard infrastructure providers
                (Vercel and Supabase) may process transient server request logs
                and IP addresses to deliver the service and prevent abuse.
              </p>
            </section>

            <section>
              <h2 className="text-base font-semibold text-[#f4f4f0]">
                4. Data Requests
              </h2>
              <p className="mt-1.5 text-zinc-400">
                Because access requires being 18+, we do not knowingly collect
                data from anyone under 18. To request deletion of your account
                record (unless preserved for active ban enforcement or safety
                records), contact the site administrator.
              </p>
            </section>
          </div>
        </div>
      </div>
    </main>
  );
}
