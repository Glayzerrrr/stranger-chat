import type { Metadata } from 'next';
import Link from 'next/link';
import BrandLogo from '@/components/BrandLogo';

export const metadata: Metadata = {
  title: 'Terms of Service & Community Rules — StrangerChat (ometalk.me)',
  description:
    'Full Terms of Service, 18+ eligibility rules, moderation policy, and liability disclaimers for StrangerChat (ometalk.me).',
};

const SECTIONS = [
  { id: 'acceptance', label: '1. Acceptance' },
  { id: 'eligibility', label: '2. 18+ Age Rule' },
  { id: 'accounts', label: '3. Accounts & Bans' },
  { id: 'conduct', label: '4. Prohibited Conduct' },
  { id: 'personal-info', label: '5. Personal Info' },
  { id: 'moderation', label: '6. Reports & Filtering' },
  { id: 'external', label: '7. External Services' },
  { id: 'availability', label: '8. Service & Uptime' },
  { id: 'warranties', label: '9. Disclaimers' },
  { id: 'liability', label: '10. Liability' },
  { id: 'indemnity', label: '11. Indemnification' },
  { id: 'general', label: '12. General Terms' },
] as const;

export default function TermsPage() {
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
              href="/privacy"
              className="text-zinc-400 transition-colors hover:text-white"
            >
              Privacy Policy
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
              Terms of Service &amp; Community Rules
            </h1>
            <p className="mt-3 text-sm leading-relaxed text-zinc-400">
              Please read these Terms of Service (&ldquo;Terms&rdquo;) carefully
              before using StrangerChat at{' '}
              <span className="text-zinc-200">ometalk.me</span> and{' '}
              <span className="text-zinc-200">www.ometalk.me</span> (collectively,
              the &ldquo;Service&rdquo;). By signing in, starting a chat, or
              otherwise accessing the Service, you agree to be legally bound by
              these Terms and our{' '}
              <Link
                href="/privacy"
                className="text-zinc-200 underline underline-offset-2 hover:text-white"
              >
                Privacy Policy
              </Link>
              .
            </p>

            {/* Quick Section Navigation */}
            <nav
              aria-label="Terms sections"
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
            <section id="acceptance">
              <h2 className="text-base font-semibold text-[#f4f4f0]">
                1. Acceptance &amp; Changes to These Terms
              </h2>
              <p className="mt-2 text-zinc-400">
                These Terms govern your access to and use of the Service. If you
                do not agree to every provision in these Terms, you must not
                access or use the Service and should leave immediately.
              </p>
              <p className="mt-2 text-zinc-400">
                We may revise these Terms from time to time to reflect safety
                improvements, technical changes, or legal requirements. Any
                updates take effect when posted on this page with an updated
                Effective Date. Your continued use of the Service after changes
                are posted constitutes acceptance of the revised Terms.
              </p>
            </section>

            {/* 2 */}
            <section id="eligibility">
              <h2 className="text-base font-semibold text-[#f4f4f0]">
                2. Eligibility &amp; Strict 18+ Age Requirement
              </h2>
              <p className="mt-2 text-zinc-400">
                You must be at least{' '}
                <strong className="text-zinc-200">18 years of age</strong> (or
                the age of legal majority in your jurisdiction, if higher) to
                create a session or participate in any conversation on this
                platform.
              </p>
              <ul className="mt-2.5 list-disc space-y-1.5 pl-5 text-zinc-400">
                <li>
                  By signing in with Google and clicking{' '}
                  <strong className="text-zinc-200">Start Chatting</strong>, you
                  represent and warrant that you are 18 years old or older and
                  legally capable of entering into a binding agreement.
                </li>
                <li>
                  No one under 18 is permitted to access the chat, even with
                  parental permission.
                </li>
                <li>
                  If we suspect or receive credible reports that an account is
                  being operated by a minor, that account will be{' '}
                  <strong className="text-zinc-200">
                    permanently suspended immediately
                  </strong>{' '}
                  without prior notice.
                </li>
              </ul>
            </section>

            {/* 3 */}
            <section id="accounts">
              <h2 className="text-base font-semibold text-[#f4f4f0]">
                3. Account Authentication, Identity &amp; Ban Evasion
              </h2>
              <p className="mt-2 text-zinc-400">
                To prevent automated spam, bots, and repeat offenders, access to
                chat requires signing in with a verified{' '}
                <strong className="text-zinc-200">Google account</strong>. Your
                email address, name, and profile photo are kept private from
                other chat participants.
              </p>
              <ul className="mt-2.5 list-disc space-y-1.5 pl-5 text-zinc-400">
                <li>
                  You are strictly responsible for all activity conducted
                  through your signed-in account. Do not share your session or
                  allow others to chat on your behalf.
                </li>
                <li>
                  <strong className="text-zinc-200">
                    No Ban Evasion:
                  </strong>{' '}
                  If your account has been suspended, you may not attempt to
                  regain access by creating or using alternate Google accounts,
                  automated scripts, or any technical workaround.
                </li>
                <li>
                  We reserve the right to revoke access or terminate any account
                  at our sole discretion at any time.
                </li>
              </ul>
            </section>

            {/* 4 */}
            <section id="conduct">
              <h2 className="text-base font-semibold text-[#f4f4f0]">
                4. Community Rules &amp; Prohibited Conduct
              </h2>
              <p className="mt-2 text-zinc-400">
                You are solely responsible for the messages you send. While
                using the Service, you agree{' '}
                <strong className="text-zinc-200">NOT</strong> to engage in any
                of the following prohibited behaviors:
              </p>

              <div className="mt-3 space-y-3 rounded-xl border border-white/[0.06] bg-surface-light p-4 text-xs leading-relaxed text-zinc-400">
                <div>
                  <strong className="text-zinc-200">
                    A. Hate Speech, Harassment &amp; Threats:
                  </strong>{' '}
                  Any hate speech, racial or ethnic slurs, homophobia,
                  transphobia, religious bigotry, targeted harassment, bullying,
                  intimidation, threats of physical violence, encouragement of
                  self-harm or suicide, or abusive behavior will not be
                  tolerated.
                </div>
                <div>
                  <strong className="text-zinc-200">
                    B. Sexual, Explicit &amp; Exploitative Content:
                  </strong>{' '}
                  Unsolicited sexual advances, sexually explicit roleplay,
                  prostitution, sexual solicitation, non-consensual sexual
                  content, sextortion, or any content involving or referencing
                  minors in a sexual or exploitative manner (CSAE/CSAM). Any
                  minor-exploitation content triggers an immediate permanent ban
                  and may be reported to relevant law enforcement authorities.
                </div>
                <div>
                  <strong className="text-zinc-200">
                    C. Doxxing &amp; Impersonation:
                  </strong>{' '}
                  Soliciting, threatening to publish, or distributing private
                  identifying information about any individual without consent,
                  or impersonating staff, moderators, public figures, or another
                  user.
                </div>
                <div>
                  <strong className="text-zinc-200">
                    D. Spam, Scams &amp; Commercial Solicitation:
                  </strong>{' '}
                  Sending unsolicited promotions, referral links, crypto/forex
                  schemes, phishing attempts, begging/financial requests
                  (&ldquo;CashApp&rdquo;, &ldquo;Venmo&rdquo;, etc.), automated
                  bot messages, or intentionally flooding conversations.
                </div>
                <div>
                  <strong className="text-zinc-200">
                    E. Technical Abuse &amp; Security Interference:
                  </strong>{' '}
                  Deploying bots, scrapers, or modified clients; attempting to
                  bypass our URL or keyword filters; probing or attacking our
                  databases, WebSocket channels, API routes, or admin endpoints;
                  manipulating the matchmaking queue; or falsely mass-reporting
                  innocent users.
                </div>
                <div>
                  <strong className="text-zinc-200">F. Illegal Activity:</strong>{' '}
                  Using the chat to buy, sell, promote, or coordinate anything
                  illegal under applicable local, national, or international
                  law.
                </div>
              </div>
            </section>

            {/* 5 */}
            <section id="personal-info">
              <h2 className="text-base font-semibold text-[#f4f4f0]">
                5. Protect Your Privacy — Do Not Share Personal Information
              </h2>
              <p className="mt-2 text-zinc-400">
                Every match pairs you with an unverified stranger. Even if someone
                appears friendly or trustworthy, you do not know who they are in
                real life. For your own safety:
              </p>
              <ul className="mt-2.5 list-disc space-y-1.5 pl-5 text-zinc-400">
                <li>
                  Never share your full legal name, home address, phone number,
                  email address, school, workplace, daily routine, or private
                  photos.
                </li>
                <li>
                  Never share passwords, verification codes, banking details,
                  UPI/payment IDs, or financial information.
                </li>
                <li>
                  Do not send or trust clickable URLs (automated filters attempt
                  to strip links, but you should still treat any pasted link or
                  obfuscated web address with extreme caution).
                </li>
              </ul>
            </section>

            {/* 6 */}
            <section id="moderation">
              <h2 className="text-base font-semibold text-[#f4f4f0]">
                6. Reporting, Filtering &amp; Moderation Enforcement
              </h2>
              <p className="mt-2 text-zinc-400">
                User reports are our primary mechanism for keeping the platform
                safe:
              </p>
              <ul className="mt-2.5 list-disc space-y-1.5 pl-5 text-zinc-400">
                <li>
                  <strong className="text-zinc-200">Automated Filters:</strong>{' '}
                  Messages pass through lightweight client-side URL removal and
                  spam checks before display. These filters do not guarantee
                  protection against offensive language.
                </li>
                <li>
                  <strong className="text-zinc-200">How Reporting Works:</strong>{' '}
                  Clicking <strong className="text-zinc-200">Report</strong>{' '}
                  captures the active chat session&apos;s transcript along with
                  your chosen reason and immediately ends the chat if it is
                  still active. You may submit one report per room session.
                </li>
                <li>
                  <strong className="text-zinc-200">
                    Automatic &amp; Manual Bans:
                  </strong>{' '}
                  Accounts that accumulate multiple unique user reports (currently
                  5 unique reports) are automatically suspended, and platform
                  moderators may manually ban any account immediately upon
                  reviewing a report or witnessing a violation.
                </li>
                <li>
                  <strong className="text-zinc-200">No Abuse of Reports:</strong>{' '}
                  Submitting false or retaliatory reports against compliant users
                  is a violation of these Terms and may result in your own
                  suspension.
                </li>
              </ul>
            </section>

            {/* 7 */}
            <section id="external">
              <h2 className="text-base font-semibold text-[#f4f4f0]">
                7. External Services &amp; Off-Platform Interactions
              </h2>
              <p className="mt-2 text-zinc-400">
                Users occasionally share usernames or invite each other to
                continue chatting on third-party platforms, apps, or websites
                (such as Instagram, Snapchat, Discord, WhatsApp, Telegram, or
                external links).
              </p>
              <p className="mt-2 text-zinc-400">
                <strong className="text-zinc-200">
                  If you choose to move to an external service, you do so
                  strictly at your own risk.
                </strong>{' '}
                We do not control, monitor, verify, or endorse any third-party
                service. Once you leave <span className="text-zinc-200">ometalk.me</span>,
                our Terms, moderation tools, and protections no longer apply, and
                we are <strong className="text-zinc-200">not responsible or liable</strong>{' '}
                for anything that happens on those external platforms — including
                harassment, scams, identity theft, malware, extortion, or
                off-platform meetings.
              </p>
            </section>

            {/* 8 */}
            <section id="availability">
              <h2 className="text-base font-semibold text-[#f4f4f0]">
                8. Service Availability, Modifications &amp; Termination
              </h2>
              <p className="mt-2 text-zinc-400">
                Matchmaking depends on other active users being online at the
                same time. We do not guarantee that matches will always be
                available, uninterrupted, or error-free. We reserve the right to
                modify, throttle, temporarily suspend, or permanently
                discontinue any feature or the entire Service at any time
                without notice or liability.
              </p>
            </section>

            {/* 9 */}
            <section id="warranties">
              <h2 className="text-base font-semibold text-[#f4f4f0]">
                9. Disclaimer of Warranties
              </h2>
              <p className="mt-2 uppercase text-xs leading-relaxed text-zinc-400">
                THE SERVICE IS PROVIDED ON AN &ldquo;AS IS&rdquo; AND &ldquo;AS
                AVAILABLE&rdquo; BASIS WITHOUT WARRANTIES OF ANY KIND, EITHER
                EXPRESS OR IMPLIED, INCLUDING WITHOUT LIMITATION IMPLIED
                WARRANTIES OF MERCHANTABILITY, FITNESS FOR A PARTICULAR PURPOSE,
                NON-INFRINGEMENT, ACCURACY, OR SECURITY. WE DO NOT PRE-SCREEN OR
                VERIFY THE IDENTITY, AGE, BACKGROUND, OR STATEMENTS OF ANY USER,
                AND WE MAKE NO GUARANTEE REGARDING THE BEHAVIOR OR CONTENT OF
                ANY STRANGER YOU ARE PAIRED WITH.
              </p>
            </section>

            {/* 10 */}
            <section id="liability">
              <h2 className="text-base font-semibold text-[#f4f4f0]">
                10. Limitation of Liability
              </h2>
              <p className="mt-2 uppercase text-xs leading-relaxed text-zinc-400">
                TO THE MAXIMUM EXTENT PERMITTED BY APPLICABLE LAW, THE SERVICE
                OPERATORS, MAINTAINERS, AND CONTRIBUTORS SHALL NOT BE LIABLE FOR
                ANY DIRECT, INDIRECT, INCIDENTAL, SPECIAL, CONSEQUENTIAL,
                EXEMPLARY, OR PUNITIVE DAMAGES — INCLUDING LOSS OF DATA,
                EMOTIONAL DISTRESS, REPUTATIONAL HARM, FINANCIAL LOSS, OR HARM
                ARISING FROM USER INTERACTIONS, ACCOUNT SUSPENSIONS, SERVICE
                DOWNTIME, OR OFF-PLATFORM SERVICES — EVEN IF ADVISED OF THE
                POSSIBILITY OF SUCH DAMAGES. YOUR SOLE AND EXCLUSIVE REMEDY FOR
                DISSATISFACTION WITH THE SERVICE IS TO CLICK &ldquo;END&rdquo; OR
                &ldquo;SKIP&rdquo; AND STOP USING THE SERVICE.
              </p>
            </section>

            {/* 11 */}
            <section id="indemnity">
              <h2 className="text-base font-semibold text-[#f4f4f0]">
                11. Indemnification
              </h2>
              <p className="mt-2 text-zinc-400">
                You agree to defend, indemnify, and hold harmless the platform
                operators and maintainers from and against any claims,
                liabilities, damages, losses, and expenses (including reasonable
                legal fees) arising out of or related to your use of the Service,
                content you transmit, your interactions with other users (on or
                off the platform), or your violation of these Terms or any
                applicable law.
              </p>
            </section>

            {/* 12 */}
            <section id="general">
              <h2 className="text-base font-semibold text-[#f4f4f0]">
                12. Severability, Assignment &amp; Entire Agreement
              </h2>
              <p className="mt-2 text-zinc-400">
                If any provision of these Terms is held invalid or unenforceable
                by a court of competent jurisdiction, that provision shall be
                enforced to the maximum extent permissible and all remaining
                provisions will remain in full force and effect. Our failure to
                enforce any right or provision of these Terms does not waive
                that right. Together with our{' '}
                <Link
                  href="/privacy"
                  className="text-zinc-200 underline underline-offset-2 hover:text-white"
                >
                  Privacy Policy
                </Link>
                , these Terms constitute the entire agreement between you and
                us regarding the Service.
              </p>
            </section>
          </div>
        </article>
      </div>
    </main>
  );
}
