import type { Metadata } from "next";
import Link from "next/link";
import { SiteHeader } from "@/components/site-header";
import { SiteFooter } from "@/components/site-footer";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description: "Learn how Fibonacci Visualized handles technical information, cookies, and advertising technologies.",
  alternates: { canonical: "/privacy" },
  robots: { index: true, follow: true },
};

export default function PrivacyPage() {
  return (
    <>
      <SiteHeader />
      <main className="legal-page">
        <p className="eyebrow"><span className="eyebrow-line" /> YOUR PRIVACY MATTERS</p>
        <h1>A clear note on <em>privacy.</em></h1>
        <p className="legal-lede">
          This policy explains what information may be processed when you visit
          Fibonacci Visualized, how advertising technologies work on the site,
          and the choices available to you.
          <span className="legal-updated">LAST UPDATED · DECEMBER 10, 2026</span>
        </p>

        <div className="legal-content">
          <section>
            <h2>Who operates this website?</h2>
            <p>
              Fibonacci Visualized is an educational mathematics website created
              by Yasir Ali as part of the YAP Studios portfolio. For questions
              about this policy, please use the contact route on our <Link href="/contact">Contact page</Link>.
            </p>
          </section>

          <section>
            <h2>Information processed when you visit</h2>
            <p>
              The website does not require you to create an account or provide
              personal details to use its public mathematics content and tools.
              Like most websites, the hosting and security infrastructure may
              process technical request information such as an IP address,
              browser and device details, requested pages, timestamps, and
              referring pages to deliver the site, protect it, and diagnose
              operational issues.
            </p>
            <p>
              The interactive mathematics tools are provided for on-page
              exploration. Do not enter passwords, financial details, or other
              sensitive personal information into any public website tool.
            </p>
          </section>

          <section>
            <h2>Cookies and advertising</h2>
            <p>
              Fibonacci Visualized is configured to use Google AdSense to support the
              website through advertising. If and when Google ads are served, Google and its
              advertising partners may use cookies, web beacons, IP addresses,
              or similar identifiers to deliver, measure, and improve ads.
              These technologies may allow ads to be based on a visitor&apos;s
              previous visits to this website or other websites.
            </p>
            <p>
              Third-party vendors, including Google, use cookies to serve ads
              based on a user&apos;s prior visits to this website or other websites.
              Google&apos;s advertising cookies enable Google and its partners to
              serve ads based on visits to this site and/or other sites on the
              Internet.
            </p>
            <p>
              You can manage personalized advertising through <a href="https://adssettings.google.com/" target="_blank" rel="noreferrer">Google Ads Settings</a>.
              You can also learn about other available opt-out choices at
              <a href="https://www.aboutads.info/choices/" target="_blank" rel="noreferrer"> YourAdChoices</a>.
            </p>
            <p>
              For more information, read <a href="https://policies.google.com/technologies/partner-sites" target="_blank" rel="noreferrer">How Google uses information from sites or apps that use its services</a>.
              If other advertising vendors are enabled in the future, this
              policy will be updated to identify them and link to their privacy
              and opt-out information.
            </p>
          </section>

          <section>
            <h2>Third-party services and links</h2>
            <p>
              The site may load or link to services operated by other
              organizations, including Google advertising and externally hosted
              resources. Those services operate under their own privacy
              policies and terms. We do not control how an external service
              processes information after you leave this website.
            </p>
          </section>

          <section>
            <h2>Your choices</h2>
            <ul>
              <li>You can manage or limit personalized advertising using the controls linked above.</li>
              <li>You can configure cookie handling in your browser; blocking some cookies or scripts may affect third-party features.</li>
              <li>Where a consent message or privacy control is presented, you can use it to make or update the choices available for your location.</li>
            </ul>
          </section>

          <section>
            <h2>Policy updates</h2>
            <p>
              This policy may change when the website&apos;s features, advertising
              partners, or legal requirements change. The latest revision date
              will be shown at the top of this page.
            </p>
          </section>

          <section>
            <h2>Questions about privacy?</h2>
            <p>
              If you have a question or need to raise a privacy concern, visit
              our <Link href="/contact">Contact page</Link>. Please avoid posting
              personal or sensitive information in a public issue.
            </p>
          </section>
        </div>
      </main>
      <SiteFooter />
    </>
  );
}
