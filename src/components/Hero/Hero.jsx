import { Link } from "react-router-dom";
import { PROFILES } from "../profiles";
import portrait560 from "../../assets/portrait-560.webp";
import portrait1000 from "../../assets/portrait-1000.webp";
import "./Hero.css";

const [github, , tryhackme] = PROFILES;

export default function Hero() {
  return (
    <section className="hero" aria-labelledby="hero-title">
      <div className="wrap hero-grid">
        <div className="hero-copy">
          <p className="eyebrow hero-eyebrow rise" style={{ "--i": 0 }}>
            <span className="hero-dot" aria-hidden="true" />
            Cyber Security Student
          </p>

          <h1 id="hero-title" className="hero-title rise" style={{ "--i": 1 }}>
            Milan Büki
          </h1>

          <p className="hero-statement rise" style={{ "--i": 2 }}>
            Interested in <em className="serif">information security</em>,{" "}
            <em className="serif">network security</em> and{" "}
            <em className="serif">pentesting</em>.
          </p>

          <p className="hero-lead rise" style={{ "--i": 3 }}>
            I learn by building things and running them myself – from a
            self-hosted web server behind a Cloudflare Tunnel to puzzles built
            on cryptography and steganography.
          </p>

          <div className="hero-actions rise" style={{ "--i": 4 }}>
            <Link to="/projects" className="btn">
              View projects <span className="btn-arrow" aria-hidden="true">→</span>
            </Link>
            <Link to="/#contact" className="btn btn--ghost">
              Get in touch
            </Link>
          </div>
        </div>

        <figure className="hero-figure">
          <img
            src={portrait1000}
            srcSet={`${portrait560} 560w, ${portrait1000} 1000w`}
            sizes="(min-width: 900px) 40vw, 100vw"
            width="1000"
            height="1250"
            alt="Black-and-white portrait of Milan Büki on a rooftop"
            fetchPriority="high"
          />
        </figure>
      </div>

      <div className="wrap">
        <dl className="hero-facts rise" style={{ "--i": 5 }}>
          <div>
            <dt>Based in</dt>
            <dd>Overath, Germany</dd>
          </div>
          <div>
            <dt>Focus</dt>
            <dd>InfoSec · NetSec · Pentesting</dd>
          </div>
          <div>
            <dt>Practice</dt>
            <dd>
              <a href={tryhackme.href} className="text-link" target="_blank" rel="noopener noreferrer">
                TryHackMe <span aria-hidden="true">↗</span>
              </a>
            </dd>
          </div>
          <div>
            <dt>Code</dt>
            <dd>
              <a href={github.href} className="text-link" target="_blank" rel="noopener noreferrer">
                GitHub <span aria-hidden="true">↗</span>
              </a>
            </dd>
          </div>
        </dl>
      </div>
    </section>
  );
}
