import Image from "next/image";
import Link from "next/link";
import { Footer } from "@/components/Footer";
import { Icon } from "@/components/Icon";
import { ReelGallery } from "@/components/ReelGallery";
import { Wordmark } from "@/components/Wordmark";
import { capabilities, demos, site } from "@/content/site";
import { getReels } from "@/lib/reels";

export const dynamic = "force-static";

export default function Home() {
  return (
    <>
      <header className="nav wrap">
        <Wordmark />
        <nav className="nav-links" aria-label="Main">
          <a href="#demos">Demo reels</a>
          <a href="#about">About</a>
          <Link href="/email" className="button button-dark">
            Email
            <Icon name="arrow-up-right-light" />
          </Link>
        </nav>
      </header>

      <main>
        <section className="hero wrap">
          <div className="hero-copy">
            <p className="label with-dot">{`${site.role}  /  Remote recording`}</p>
            <h1 className="hero-name">
              <span>{site.firstName}</span> <span>{site.lastName}.</span>
            </h1>
            <p className="hero-intro">
              A grounded voice with a wry edge.{" "}
              <br />
              For brands, characters, and stories that stick.
            </p>
            <a href="#demos" className="button button-orange">
              Watch demos
              <Icon name="arrow-down" />
            </a>
          </div>
          <figure className="portrait">
            <Image
              src="/images/portrait.png"
              alt={`${site.name} wearing headphones beside a studio microphone`}
              width={610}
              height={472}
              sizes="(max-width: 960px) 100vw, 610px"
              priority
            />
            <figcaption>
              <span>{"Fig. 01  /  In the booth"}</span>
              <span className="on-mic">On mic</span>
            </figcaption>
          </figure>
        </section>

        <ul className="specialties wrap" aria-label="Voice specialties">
          {demos.map((demo, index) => (
            <li key={demo.id}>
              <span className="specialty-number">0{index + 1} /</span>
              {demo.title}
            </li>
          ))}
        </ul>

        <section id="demos" className="reels wrap">
          <div className="reels-heading">
            <div>
              <p className="label">01 / The demo reels</p>
              <h2>Hear the range.</h2>
            </div>
            <p className="reels-intro">
              Three short reels, from conversational reads{" "}
              <br />
              to characters with a world of their own.
            </p>
          </div>
          <ReelGallery reels={getReels()} />
        </section>

        <section id="about" className="about wrap">
          <div className="about-copy">
            <p className="label">02 / Behind the mic</p>
            <h2>Hi, I’m {site.firstName}.</h2>
            <p className="bio">
              I’m a voice actor drawn to grounded reads, oddball characters, and the quiet beats
              that make a story feel real. I take direction well and love finding the version of a
              line that clicks.
            </p>
            <dl className="capabilities">
              {capabilities.map(([term, detail]) => (
                <div key={term}>
                  <dt>{term}</dt>
                  <dd>{detail}</dd>
                </div>
              ))}
            </dl>
          </div>
          <figure className="studio">
            <Image
              src="/images/microphone.png"
              alt="Studio condenser microphone in a shock mount"
              width={535}
              height={345}
              sizes="(max-width: 960px) 100vw, 535px"
            />
            <figcaption>
              <span>Fig. 02 / Studio detail</span>
              <span>Mono / 48 kHz</span>
            </figcaption>
          </figure>
        </section>

        <section className="invitation wrap">
          <div>
            <p className="label">03 / Bookings</p>
            <h2>Have a part in mind?</h2>
            <p>Tell me what you’re making and what you need it to sound like.</p>
          </div>
          <Link href="/email" className="button button-dark">
            Go to email page
            <Icon name="arrow-up-right-light" />
          </Link>
        </section>
      </main>

      <Footer />
    </>
  );
}
