import { Link } from "react-router-dom";
import "./CaseStudy.css";

// Shared layout for all project detail pages: header, meta facts, body + sidebar.
export default function CaseStudy({ title, subtitle, meta, aside, children }) {
  return (
    <article className="page case">
      <title>{`${title} · Milan Büki`}</title>
      <div className="wrap">
        <Link to="/projects" className="text-link case-back rise">
          <span aria-hidden="true">←</span> All projects
        </Link>

        <header className="case-head">
          <p className="eyebrow rise" style={{ "--i": 1 }}>
            Project
          </p>
          <h1 className="page-title rise" style={{ "--i": 2 }}>
            {title}
          </h1>
          <p className="page-intro rise" style={{ "--i": 3 }}>
            {subtitle}
          </p>
        </header>

        <dl className="case-meta rise" style={{ "--i": 4 }}>
          {meta.map(([label, value]) => (
            <div key={label}>
              <dt>{label}</dt>
              <dd>{value}</dd>
            </div>
          ))}
        </dl>

        <div className="case-grid">
          <div className="case-body">{children}</div>
          <aside className="case-aside">{aside}</aside>
        </div>
      </div>
    </article>
  );
}
