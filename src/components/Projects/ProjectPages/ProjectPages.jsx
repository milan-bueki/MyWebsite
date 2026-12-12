import ProjectList from "../ProjectList";

export default function ProjectPages() {
  return (
    <div className="page">
      <title>Projects · Milan Büki</title>
      <div className="wrap">
        <header className="page-head">
          <p className="eyebrow rise">Projects</p>
          <h1 className="page-title rise" style={{ "--i": 1 }}>
            A growing collection <span className="serif">of my work.</span>
          </h1>
          <p className="page-intro rise" style={{ "--i": 2 }}>
            Self-hosted web development, practical experiments and interactive
            ideas that reflect my learning journey in development and cyber
            security.
          </p>
        </header>

        <ProjectList headingLevel="h2" />
      </div>
    </div>
  );
}
