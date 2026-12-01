import Seo from "../components/Seo.tsx";
import {
  COMPANY_LEGAL_NAME,
  COMPANY_NUMBER,
  COMPANY_REGISTERED_OFFICE,
  CONTACT_EMAIL,
} from "@/lib/business";

// Keep this in step with what the site actually does. If a tracker, cookie, embed or new
// form field is added, this page must be updated in the same change.
const LAST_UPDATED = "1 December 2026";

const Section = ({ title, children }: { title: string; children: React.ReactNode }) => (
  <section className="mb-10">
    <h2 className="text-2xl font-bold mb-4">{title}</h2>
    <div className="space-y-3 text-muted-foreground leading-relaxed">{children}</div>
  </section>
);

const Privacy = () => {
  return (
    <div className="min-h-screen pt-20">
      <Seo
        title="Privacy Notice | Gutter Matter Ltd"
        description="How Gutter Matter Ltd collects, uses and protects the personal information you give us when you request an estimate or contact us."
      />
      <section className="bg-gradient-to-br from-primary/10 via-background to-background py-20">
        <div className="container mx-auto px-4">
          <div className="max-w-3xl mx-auto text-center">
            <h1 className="text-4xl md:text-5xl font-bold mb-6">Privacy Notice</h1>
            <p className="text-muted-foreground">Last updated: {LAST_UPDATED}</p>
          </div>
        </div>
      </section>

      <div className="container mx-auto px-4 py-16">
        <div className="max-w-3xl mx-auto">
          <Section title="Who we are">
            <p>
              This website is run by {COMPANY_LEGAL_NAME} (trading as Gutter Matter), a company registered in
              England and Wales, company number {COMPANY_NUMBER}, registered office {COMPANY_REGISTERED_OFFICE}.
              We are the controller of the personal information described below.
            </p>
            <p>
              If you have any questions about this notice or your information, email us at{" "}
              <a href={`mailto:${CONTACT_EMAIL}`} className="text-primary hover:underline">
                {CONTACT_EMAIL}
              </a>{" "}
              or call{" "}
              <a href="tel:+447586366303" className="text-primary hover:underline">
                07586 366303
              </a>
              .
            </p>
          </Section>

          <Section title="What we collect">
            <p>When you send an enquiry through our contact form, we receive:</p>
            <ul className="list-disc pl-6 space-y-1">
              <li>your name, email address and phone number</li>
              <li>your postcode and, if you give it, your address</li>
              <li>the message you write to us</li>
            </ul>
            <p>
              If you call, text or email us, we receive whatever you choose to share, such as your contact details,
              your address and photos of the work needed.
            </p>
            <p>
              When you visit the website, we collect anonymous, aggregated statistics (such as which pages are viewed
              and roughly where visitors come from). These cannot be used to identify you.
            </p>
          </Section>

          <Section title="How and why we use it">
            <ul className="list-disc pl-6 space-y-2">
              <li>
                <strong>To reply to your enquiry and give you an estimate.</strong> We use your details because you
                have asked us to take these steps before entering into a contract with you.
              </li>
              <li>
                <strong>To carry out and invoice the work</strong> if you go ahead, as part of our contract with you.
              </li>
              <li>
                <strong>To keep business and tax records</strong>, which we are legally required to do.
              </li>
              <li>
                <strong>To understand how the website is used</strong>, through anonymous statistics, which is in our
                legitimate interest of improving the site.
              </li>
            </ul>
            <p>We do not sell your information, and we do not use it for marketing.</p>
          </Section>

          <Section title="Who we share it with">
            <p>We only share your information with service providers that help us run the business:</p>
            <ul className="list-disc pl-6 space-y-1">
              <li>EmailJS, which delivers contact-form messages to our inbox</li>
              <li>Vercel, which hosts this website and provides the anonymous visit statistics</li>
              <li>our email provider, where your messages are stored</li>
            </ul>
            <p>
              Some of these providers may process information outside the UK. Where they do, they are bound by the
              safeguards UK data protection law requires, such as adequacy regulations or standard contractual
              clauses.
            </p>
          </Section>

          <Section title="How long we keep it">
            <p>
              If your enquiry does not lead to any work, we keep it only for as long as we need to deal with it, and
              no longer than 12 months. If we carry out work for you, we keep the related records for 6 years after
              the end of the financial year they relate to, as required for company and tax records.
            </p>
          </Section>

          <Section title="Cookies">
            <p>
              This website does not set cookies. Links to other sites, such as Google, Checkatrade and Facebook, take
              you to services with their own privacy and cookie policies.
            </p>
          </Section>

          <Section title="Your rights">
            <p>
              You have the right to ask for a copy of the information we hold about you, and to ask us to correct it,
              delete it, restrict how we use it or object to our use of it. To make a request, contact us using the
              details above. We will reply within one month.
            </p>
            <p>
              If you are unhappy with how we have handled your information, you can complain to the Information
              Commissioner's Office (ICO) at{" "}
              <a
                href="https://ico.org.uk/make-a-complaint/"
                target="_blank"
                rel="noopener noreferrer"
                className="text-primary hover:underline"
              >
                ico.org.uk
              </a>{" "}
              or on 0303 123 1113. We would appreciate the chance to put things right first, so please contact us
              before going to the ICO.
            </p>
          </Section>
        </div>
      </div>
    </div>
  );
};

export default Privacy;
