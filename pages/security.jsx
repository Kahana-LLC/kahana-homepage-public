import React from 'react';
import Link from 'next/link';
import SEO from '../components/SEO';
import TableOfContents from '../components/TableOfContents';
import { APP_HOME_HREF, APP_URL } from '../components/nav/navConfig';
import { CONTACT_URL, withProductUtm } from '../lib/productLinks';

const CANONICAL = 'https://about.kahana.io/security';

const tocStructure = [
  { id: 'how-we-think', label: 'How we think about security' },
  { id: 'accounts-access', label: 'Accounts & access' },
  { id: 'hubs-visibility', label: 'Hubs & visibility' },
  { id: 'ai-indexing', label: 'AI indexing' },
  { id: 'adult-age', label: 'Adult content & age' },
  { id: 'payments', label: 'Payments' },
  { id: 'infrastructure', label: 'Infrastructure' },
  { id: 'analytics-logging', label: 'Analytics' },
  { id: 'responsible-disclosure', label: 'Report an issue' },
  { id: 'faq', label: 'FAQ' },
];

const linkClass =
  'font-semibold text-[#8A6622] no-underline underline-offset-4 hover:underline';

export default function Security() {
  return (
    <>
      <SEO
        title="Security | Kahana"
        description="How Kahana protects accounts, hubs, and payments in the Digital Library."
        url={CANONICAL}
        type="website"
      />

      <TableOfContents items={tocStructure} />

      <div className="min-h-screen bg-[#F7F3EA] lg:ml-80">
        <div className="bg-gradient-to-b from-[#EDE6D2] to-white py-16 sm:py-24">
          <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
            <div className="mb-8 text-center">
              <p className="mb-4 text-sm font-semibold uppercase tracking-wide text-[#8A6622]">
                Security
              </p>
              <h1 className="mb-6 text-4xl font-extrabold text-[#3B2F1A] sm:text-5xl lg:text-6xl">
                Security for the Digital Library
              </h1>
              <p className="mx-auto max-w-2xl text-xl leading-relaxed text-gray-700 sm:text-2xl">
                Kahana is a Digital Library of curated hubs. We protect accounts, who can open what,
                and how payments work.
              </p>
              <p className="mt-8 flex flex-wrap justify-center gap-x-4 gap-y-2 text-base">
                <Link href="/privacy-policy" className={linkClass}>
                  Privacy
                </Link>
                <Link href="/help/trust" className={linkClass}>
                  Trust
                </Link>
                <Link href={CONTACT_URL} className={linkClass}>
                  Contact
                </Link>
              </p>
            </div>
          </div>
        </div>

        <div className="mx-auto max-w-4xl px-4 py-12 sm:px-6 lg:px-8">
          <div className="mb-12 flex flex-col border-b border-gray-200 pb-8 sm:flex-row sm:items-center sm:justify-between">
            <h2 className="mb-2 text-2xl font-bold text-[#3B2F1A] sm:mb-0">Security @ Kahana</h2>
            <p className="text-sm text-gray-600">
              Effective <span className="font-semibold text-[#3B2F1A]">July 15, 2026</span>
            </p>
          </div>

          <article className="prose prose-lg max-w-none">
            <section id="how-we-think" className="mb-14 scroll-mt-8">
              <h2 className="mb-4 text-3xl font-bold text-[#3B2F1A]">How we think about security</h2>
              <p className="mb-3 leading-relaxed text-gray-700">Three surfaces matter:</p>
              <ul className="list-disc space-y-2 pl-6 text-gray-700">
                <li>
                  <strong className="text-[#3B2F1A]">Identity:</strong> sign-in and sessions
                </li>
                <li>
                  <strong className="text-[#3B2F1A]">Access:</strong> private hubs, roles, paywalls,
                  adult gates
                </li>
                <li>
                  <strong className="text-[#3B2F1A]">Payments:</strong> Stripe Connect
                </li>
              </ul>
              <p className="mt-4 leading-relaxed text-gray-700">
                Creators choose what stays private, what appears on Explore, and what is paid. No
                system is perfectly secure; we keep improving the basics.
              </p>
            </section>

            <section id="accounts-access" className="mb-14 scroll-mt-8">
              <h2 className="mb-4 text-3xl font-bold text-[#3B2F1A]">Accounts &amp; access</h2>
              <ul className="list-disc space-y-2 pl-6 text-gray-700">
                <li>
                  Sign-in via <strong className="text-[#3B2F1A]">Firebase Authentication</strong>{' '}
                  (email and supported providers).
                </li>
                <li>
                  Collaborators use roles (OWNER, ADMIN, WRITE, COMMENT, READ).{' '}
                  <Link href="/help/collaborators-and-roles" className={linkClass}>
                    Roles guide
                  </Link>
                </li>
                <li>Paid access unlocks under the Kahana account that completed checkout.</li>
                <li>
                  Adult hubs need login and age verification. No anonymous &ldquo;I&apos;m 18&rdquo;
                  unlock.
                </li>
                <li>
                  Help:{' '}
                  <a
                    href={withProductUtm(`${APP_URL}/support`, { campaign: 'security_support' })}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={linkClass}
                  >
                    in-app Support
                  </a>
                </li>
              </ul>
            </section>

            <section id="hubs-visibility" className="mb-14 scroll-mt-8">
              <h2 className="mb-4 text-3xl font-bold text-[#3B2F1A]">Hubs &amp; visibility</h2>
              <ul className="list-disc space-y-2 pl-6 text-gray-700">
                <li>Hubs start private.</li>
                <li>
                  Public + listed on Explore is how work joins the library catalog.{' '}
                  <Link href="/help/list-hub-on-explore" className={linkClass}>
                    Listing checklist
                  </Link>
                </li>
                <li>
                  Public but unlisted: shareable by link; not treated like Explore-listed pages for
                  discovery or SEO.
                </li>
                <li>Private collaboration is by invite, not open to the internet.</li>
              </ul>
            </section>

            <section id="ai-indexing" className="mb-14 scroll-mt-8">
              <h2 className="mb-4 text-3xl font-bold text-[#3B2F1A]">AI indexing</h2>
              <p className="mb-3 leading-relaxed text-gray-700">
                Listed hubs default to <code>noai</code> / <code>noimageai</code>. Creators opt in
                from Hub settings → Policies → AI indexing if they want AI tools to find the hub.
                Search listing and AI crawl are separate.
              </p>
              <p className="text-gray-700">
                <Link href="/ai-content-safety" className={linkClass}>
                  AI indexing and content safety
                </Link>
              </p>
            </section>

            <section id="adult-age" className="mb-14 scroll-mt-8">
              <h2 className="mb-4 text-3xl font-bold text-[#3B2F1A]">Adult content &amp; age</h2>
              <ul className="mb-3 list-disc space-y-2 pl-6 text-gray-700">
                <li>Creators set adult yes or no before listing.</li>
                <li>Adult hubs are hidden from default Explore and are not SEO-indexed like the rest of the library.</li>
                <li>Access requires sign-in and a date of birth proving 18+.</li>
              </ul>
              <p className="text-gray-700">
                <Link href="/help/adult-content-and-age-verification" className={linkClass}>
                  Full guide
                </Link>
                {' · '}
                <Link href="/help/trust" className={linkClass}>
                  Trust
                </Link>
              </p>
            </section>

            <section id="payments" className="mb-14 scroll-mt-8">
              <h2 className="mb-4 text-3xl font-bold text-[#3B2F1A]">Payments</h2>
              <ul className="mb-3 list-disc space-y-2 pl-6 text-gray-700">
                <li>
                  Checkout runs on <strong className="text-[#3B2F1A]">Stripe Connect</strong>. Kahana Group Inc.
                  does not store full card numbers.
                </li>
                <li>
                  Creators connect Stripe for payouts. A verified badge means charge-ready Connect, not Explore ranking.
                </li>
                <li>
                  Platform fee: <strong className="text-[#3B2F1A]">5%</strong>, plus Stripe
                  processing.
                </li>
              </ul>
              <p className="text-gray-700">
                <Link href="/help/buying-and-access" className={linkClass}>
                  Buying
                </Link>
                {' · '}
                <Link href="/help/turn-on-paid-access" className={linkClass}>
                  Selling
                </Link>
              </p>
            </section>

            <section id="infrastructure" className="mb-14 scroll-mt-8">
              <h2 className="mb-4 text-3xl font-bold text-[#3B2F1A]">Infrastructure</h2>
              <ul className="mb-3 list-disc space-y-2 pl-6 text-gray-700">
                <li>Web app over HTTPS</li>
                <li>
                  <strong className="text-[#3B2F1A]">Firebase</strong> for Auth, data, functions, and
                  storage
                </li>
                <li>
                  <strong className="text-[#3B2F1A]">Stripe</strong> for payments
                </li>
              </ul>
              <p className="leading-relaxed text-gray-700">
                Production access is limited. We do not claim SOC 2 or ISO certification on this
                page unless we publish it separately.
              </p>
            </section>

            <section id="analytics-logging" className="mb-14 scroll-mt-8">
              <h2 className="mb-4 text-3xl font-bold text-[#3B2F1A]">Analytics</h2>
              <p className="leading-relaxed text-gray-700">
                Product analytics (for example Mixpanel when enabled) help us improve the library.
                On this website, non-essential analytics follow your cookie choices. See the{' '}
                <Link href="/privacy-policy" className={linkClass}>
                  Privacy Policy
                </Link>
                .
              </p>
            </section>

            <section id="responsible-disclosure" className="mb-14 scroll-mt-8">
              <h2 className="mb-4 text-3xl font-bold text-[#3B2F1A]">Report an issue</h2>
              <p className="mb-3 leading-relaxed text-gray-700">
                Found a security or privacy problem? Use the{' '}
                <Link href={CONTACT_URL} className={linkClass}>
                  contact form
                </Link>{' '}
                with steps to reproduce. Act in good faith, avoid harm, and give us time to fix
                before public disclosure.
              </p>
            </section>

            <section id="faq" className="mb-14 scroll-mt-8">
              <h2 className="mb-4 text-3xl font-bold text-[#3B2F1A]">FAQ</h2>
              <ul className="space-y-6">
                <li>
                  <strong className="text-[#3B2F1A]">Is Kahana a browser?</strong>
                  <p className="mt-1 text-gray-700">
                    No. Kahana is the Digital Library at{' '}
                    <a href={APP_HOME_HREF} target="_blank" rel="noopener noreferrer" className={linkClass}>
                      app.kahana.io
                    </a>
                    , operated by Kahana Group Inc. Older Oasis browser materials are not the current
                    product.
                  </p>
                </li>
                <li>
                  <strong className="text-[#3B2F1A]">Do you sell personal data?</strong>
                  <p className="mt-1 text-gray-700">
                    No. We earn from optional Growth plans and a fee on paid hub access, not by
                    selling Personal Data.
                  </p>
                </li>
                <li>
                  <strong className="text-[#3B2F1A]">SOC 2 / ISO?</strong>
                  <p className="mt-1 text-gray-700">
                    Not claimed here. We&apos;ll update this page if we publish certifications.
                  </p>
                </li>
                <li>
                  <strong className="text-[#3B2F1A]">Policies</strong>
                  <p className="mt-1 text-gray-700">
                    <Link href="/privacy-policy" className={linkClass}>
                      Privacy
                    </Link>
                    {' · '}
                    <Link href="/terms-and-conditions" className={linkClass}>
                      Terms
                    </Link>
                    {' · '}
                    in-app <code className="text-sm">/legal/*</code>
                  </p>
                </li>
              </ul>
            </section>
          </article>

          <hr className="my-10 border-gray-200" />
          <footer className="py-6 text-center text-gray-700">
            <Link href="/help/trust" className={linkClass}>
              Trust
            </Link>
            {' · '}
            <Link href={CONTACT_URL} className={linkClass}>
              Report an issue
            </Link>
          </footer>
        </div>
      </div>
    </>
  );
}
