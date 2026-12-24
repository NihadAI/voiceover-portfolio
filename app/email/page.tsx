import type { Metadata } from "next";
import Link from "next/link";
import { ContactForm } from "@/components/ContactForm";
import { Footer } from "@/components/Footer";
import { Icon } from "@/components/Icon";
import { Wordmark } from "@/components/Wordmark";
import { briefChecklist, site } from "@/content/site";

export const metadata: Metadata = {
  title: "Bookings",
  description: `Contact ${site.name} for bookings, auditions, and collaboration.`,
};

export default function Email() {
  return (
    <>
      <header className="nav wrap">
        <Wordmark />
        <Link href="/" className="button button-dark">
          Back to portfolio
          <Icon name="arrow-left" />
        </Link>
      </header>

      <main className="contact wrap">
        <div className="contact-intro">
          <div>
            <p className="label with-dot">Contact / Bookings</p>
            <h1>
              Let’s talk
              <br />
              voiceover.
            </h1>
            <p className="contact-lead">
              Tell me about your project, the voice you’re after, and when you need the recording.
            </p>
          </div>

          <section className="email-card" aria-label="Direct email">
            <div className="email-card-header">
              <p>01 / Direct email</p>
              <span className="envelope">
                <Icon name="envelope" size={42} />
              </span>
            </div>
            <ContactForm />
            <p className="email-card-note">
              For bookings, auditions, and collaboration. Or write to{" "}
              <a href={`mailto:${site.email}`}>{site.email}</a>
            </p>
          </section>
        </div>

        <section className="brief" aria-labelledby="brief-title">
          <h2 id="brief-title">Good to include</h2>
          <ol>
            {briefChecklist.map(([title, detail], index) => (
              <li key={title}>
                <span className="brief-number">0{index + 1}</span>
                <h3>{title}</h3>
                <p>{detail}</p>
              </li>
            ))}
          </ol>
        </section>
      </main>

      <Footer />
    </>
  );
}
