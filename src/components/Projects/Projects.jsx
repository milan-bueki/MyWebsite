import { Link } from "react-router-dom";
import ProjectList from "./ProjectList";

export default function Projects() {
  return (
    <section className="section" id="work" aria-labelledby="work-title">
      <div className="wrap">
        <header className="section-head" data-reveal>
          <p className="eyebrow">
            <span className="eyebrow-index">02</span>Work
          </p>
          <h2 id="work-title" className="section-title">
            Selected <span className="serif">projects.</span>
          </h2>
        </header>

        <ProjectList />

        <p className="section-foot" data-reveal>
          <Link to="/projects" className="text-link">
            All projects <span className="btn-arrow" aria-hidden="true">→</span>
          </Link>
        </p>
      </div>
    </section>
  );
}
