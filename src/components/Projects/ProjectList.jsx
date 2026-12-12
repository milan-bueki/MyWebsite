import { Link } from "react-router-dom";
import { PROJECTS } from "./projectData";
import "./ProjectList.css";

export default function ProjectList({ headingLevel = "h3" }) {
  const Title = headingLevel;
  return (
    <ol className="work-list">
      {PROJECTS.map((project, i) => (
        <li key={project.link} data-reveal style={{ "--i": i }}>
          <Link to={project.link} className="work-row">
            <span className="work-num" aria-hidden="true">
              {String(i + 1).padStart(2, "0")}
            </span>

            <div className="work-main">
              <Title className="work-title">
                {project.title}
                {project.latest && <span className="work-badge">Latest</span>}
              </Title>
              <p className="work-desc">{project.description}</p>
            </div>

            <ul className="tag-list work-tags" aria-label="Technologies">
              {project.tags.map((tag) => (
                <li key={tag} className="tag">
                  {tag}
                </li>
              ))}
            </ul>

            <span className="work-arrow" aria-hidden="true">
              →
            </span>
          </Link>
        </li>
      ))}
    </ol>
  );
}
