import CaseStudy from "../CaseStudy";

export default function QMunicateWebsite() {
  return (
    <CaseStudy
      title="QMunicate Website"
      subtitle="A modern React-based website combining clean frontend design with an interactive 3D-inspired visualization of a quantum optics cavity."
      meta={[
        ["Role", "Frontend Developer / Concept Design"],
        ["Stack", "React, Vite, CSS, JavaScript"],
        ["Focus", "Interactive UI, visualization, routing, branding"],
      ]}
      aside={
        <>
          <div className="case-block">
            <h2>Highlights</h2>
            <ul>
              <li>Interactive cavity visualization</li>
              <li>Camera-based “fly-through” effect</li>
              <li>Modern React landing page</li>
              <li>Clean component structure</li>
              <li>Responsive design</li>
            </ul>
          </div>

          <div className="case-block">
            <h2>Project Goals</h2>
            <p>
              Combine modern web development with intuitive visualization to
              make complex scientific concepts more accessible.
            </p>
          </div>

          <div className="case-block">
            <h2>Links</h2>
            <div className="case-links">
              <a href="https://qmunicate.de" target="_blank" rel="noopener noreferrer" className="btn">
                Visit Website <span aria-hidden="true">↗</span>
              </a>
              <a
                href="https://github.com/milan-bueki/QMunicate-Website"
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn--ghost"
              >
                View on GitHub <span aria-hidden="true">↗</span>
              </a>
            </div>
          </div>
        </>
      }
    >
      <section>
        <h2>Overview</h2>
        <p>
          QMunicate is a deep-tech startup, and this is its official website.
          It was built as a modern landing page to present the idea and vision
          of the project in a clean and structured way.
        </p>
        <p>
          Besides standard frontend elements like navigation, content sections,
          and legal pages, the project focuses on creating a more immersive
          experience through visual storytelling. A major focus was a
          responsive design that quickly and clearly communicates the core
          identity of the company across different devices and screen sizes.
        </p>
      </section>

      <section>
        <h2>Quantum Optics Cavity Visualization</h2>
        <p>
          A key feature of the website is a simplified visualization of a
          quantum optics cavity. The cavity was conceptually recreated in the
          frontend to give users an intuitive impression of the physical setup.
        </p>
        <p>
          The user can “fly” through the cavity using a camera-like movement,
          creating a dynamic perspective that makes the concept more tangible
          and engaging.
        </p>
        <p>
          This approach bridges the gap between abstract physics concepts and
          interactive web experiences.
        </p>
      </section>

      <section>
        <h2>Implementation</h2>
        <p>
          The website is built using React and structured into reusable
          components such as navigation, hero section, content blocks, and
          footer.
        </p>
        <p>
          Routing is handled with React Router, allowing separation between
          the main page and additional pages like Impressum and Privacy Policy.
        </p>
      </section>

      <section>
        <h2>What I Learned</h2>
        <p>
          This project helped me deepen my understanding of frontend
          architecture, component-based design, and routing in React.
        </p>
        <p>
          I also explored how interactive elements can enhance user
          understanding of complex topics like quantum optics, and further
          improved my practical skills in responsive design, deployment
          workflows, and building professional web experiences for real-world
          projects.
        </p>
      </section>

      <section>
        <h2>Next Steps</h2>
        <p>
          Future improvements include expanding the visualization, adding
          smoother animations, and integrating more advanced interactive
          elements.
        </p>
      </section>
    </CaseStudy>
  );
}
