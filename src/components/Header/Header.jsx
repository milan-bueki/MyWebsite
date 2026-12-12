import { Link, NavLink } from "react-router-dom";
import { PROFILES } from "../profiles";
import "./Header.css";

export default function Header() {
  return (
    <header className="nav">
      <div className="wrap nav-inner">
        <Link to="/" className="nav-brand">
          Milan Büki
          <span className="nav-brand-role" aria-hidden="true">
            / cyber security
          </span>
        </Link>

        <nav className="nav-links" aria-label="Main">
          <NavLink to="/projects" className="nav-link">
            Projects
          </NavLink>
          <NavLink to="/wetter" className="nav-link">
            Weather
          </NavLink>
          <Link to="/#contact" className="nav-link">
            Contact
          </Link>

          <span className="nav-divider" aria-hidden="true" />

          {PROFILES.map((profile) => (
            <a key={profile.label} href={profile.href} className="nav-icon" target="_blank" rel="noopener noreferrer" aria-label={profile.label}>
              <profile.Icon aria-hidden="true" />
            </a>
          ))}
        </nav>
      </div>
    </header>
  );
}
