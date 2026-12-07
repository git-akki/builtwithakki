import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { reopenCookieConsent } from "@/components/CookieConsent";

const Privacy = () => (
  <div className="min-h-screen bg-background text-foreground">
    <Navbar />
    <main id="main-content" className="pt-16">
      <div className="container max-w-2xl py-20 sm:py-28">
        <p className="text-xs font-mono text-primary uppercase tracking-[0.15em] mb-4">
          // privacy.md
        </p>
        <h1 className="text-3xl sm:text-4xl font-bold tracking-tight mb-3">Privacy Policy</h1>
        <p className="text-sm text-muted-foreground mb-12">Last updated October 28, 2026</p>

        <div className="space-y-10 text-muted-foreground leading-relaxed">
          <section>
            <h2 className="text-lg font-semibold text-foreground mb-3">What I collect</h2>
            <ul className="space-y-3">
              <li>
                <span className="font-medium text-foreground">Contact form.</span> If you send
                a message, your name, email, and message are stored in a database (Cloudflare
                D1) and trigger an email notification to me (via Resend). Used only to reply
                to you.
              </li>
              <li>
                <span className="font-medium text-foreground">Ops audit form.</span> If you ask
                for a free audit, your name, email, what your business does, the task that takes
                the most time and roughly how many hours it takes are stored the same way. I
                use them to write your audit and reply. You may get one confirmation email
                that your request arrived.
              </li>
              <li>
                <span className="font-medium text-foreground">Bot check.</span> Both forms use
                Cloudflare Turnstile to tell people from bots. It runs only on the form, sets
                no advertising cookies, and is not used to track you across sites.
              </li>
              <li>
                <span className="font-medium text-foreground">First-touch attribution.</span>{" "}
                If you accept the cookie prompt, this site notes which link or post brought you
                here (source, campaign, landing page, timestamp) in your browser's local
                storage — not a third-party cookie, not shared with any ad network. If you
                decline, none of this is stored.
              </li>
              <li>
                <span className="font-medium text-foreground">Product analytics.</span> If you
                accept the cookie prompt, anonymous events are recorded through PostHog (EU
                region): which sections you reach, which buttons you click, how far you
                scroll, and whether the contact form is started and finished. No profile is
                built, no session is recorded, and nothing is captured that you did not
                deliberately do. If you decline, the script never loads.
              </li>
              <li>
                <span className="font-medium text-foreground">Hosting.</span> This site runs on
                Cloudflare. Like any web host, Cloudflare handles your IP address and browser
                details to deliver the page and keep the site secure.
              </li>
            </ul>
          </section>

          <section>
            <h2 className="text-lg font-semibold text-foreground mb-3">Who it's shared with</h2>
            <p>
              Cloudflare (hosting, database and bot check), Resend (email delivery), and
              PostHog (product analytics, EU region) process data on my behalf to run this
              site. None of them get to use it for their own purposes. If you click "Schedule a call," you'll leave this site for Cal.com,
              which has its own privacy policy.
            </p>
          </section>

          <section>
            <h2 className="text-lg font-semibold text-foreground mb-3">Cookies & analytics</h2>
            <p>
              No ad trackers, no advertising cookies, and nothing sold or shared with
              advertisers. Two things do run, and both are gated behind the cookie prompt:
              the first-touch attribution note described above, and product analytics
              through PostHog.
            </p>
            <p className="mt-3">
              PostHog records which sections of a page get reached, which buttons get
              clicked, how far people scroll, and whether the contact form gets started and
              finished. It is configured without person profiles, without session recording,
              and without blanket click capture, so what is stored is a count of anonymous
              events and not a recording of you. Data is processed in the EU.
            </p>
            <p className="mt-3">
              If you decline, none of it loads: no script, no requests, no identifiers.
            </p>
            <button
              type="button"
              onClick={reopenCookieConsent}
              className="mt-3 text-sm font-medium text-primary hover:underline underline-offset-2"
            >
              Change cookie preferences
            </button>
          </section>

          <section>
            <h2 className="text-lg font-semibold text-foreground mb-3">Your rights</h2>
            <p>
              Want to see or delete what you sent through the contact or audit form? Email me
              and I'll handle it directly: no ticket system, no runaround. Clearing your browser's
              local storage removes the attribution note immediately, no need to ask.
            </p>
          </section>

          <section>
            <h2 className="text-lg font-semibold text-foreground mb-3">Contact</h2>
            <p>
              <a
                href="mailto:work.17akki.akash@gmail.com"
                className="text-primary underline underline-offset-2"
              >
                work.17akki.akash@gmail.com
              </a>
            </p>
          </section>
        </div>
      </div>
    </main>
    <Footer />
  </div>
);

export default Privacy;
