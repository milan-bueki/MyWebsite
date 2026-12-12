import { Link } from "react-router-dom";
import { EMAIL, PROFILES } from "../profiles";
import "./Footer.css";

export default function Footer() {
  return (
    <footer className="footer">
      <div className="wrap footer-grid">
        <div className="footer-brand">
          <Link to="/" className="footer-name">
            Milan Büki
          </Link>
          <p className="footer-role">Cyber Security Student</p>
        </div>

        <nav className="footer-col" aria-label="Footer">
          <h2 className="footer-label">Links</h2>
          <ul>
            <li>
              <a href={`mailto:${EMAIL}`} className="text-link">E-Mail</a>
            </li>
            {PROFILES.map(({ label, href }) => (
              <li key={label}>
                <a href={href} className="text-link" target="_blank" rel="noopener noreferrer">
                  {label}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <div className="footer-col">
          <h2 className="footer-label">Impressum</h2>
          <address>
            Milan Büki
            <br />
            51491 Overath
            <br />
            Deutschland
            <br />
            E-Mail:{" "}
            <a href={`mailto:${EMAIL}`} className="text-link">
              {EMAIL}
            </a>
          </address>
        </div>
      </div>

      <div className="wrap">
        <div className="footer-bottom">
          <p>© {new Date().getFullYear()} Milan Büki</p>
          <p>Self-hosted on a Raspberry Pi</p>
        </div>
      </div>
    </footer>
  );
}
