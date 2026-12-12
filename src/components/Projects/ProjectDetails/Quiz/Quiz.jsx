import { Link } from "react-router-dom";
import CaseStudy from "../CaseStudy";

export default function Quiz() {
  return (
    <CaseStudy
      title="Cryptic Quiz Challenge"
      subtitle="An interactive puzzle-based quiz I created for friends to combine fun, curiosity, and small technical challenges across decoding, Enigma-inspired codebreaking, quantum optics, and steganography."
      meta={[
        ["Role", "Developer / Concept Creator"],
        ["Stack", "React, JavaScript, CSS, Python"],
        ["Focus", "Interactive learning, puzzle design, experimentation"],
      ]}
      aside={
        <>
          <div className="case-block">
            <h2>Challenge Info</h2>
            <ul>
              <li>Estimated time: 8–10 hours</li>
              <li>Difficulty: Medium</li>
              <li>Topics: Crypto, Stego, Quantum basics</li>
            </ul>
          </div>

          <div className="case-block">
            <h2>Highlights</h2>
            <ul>
              <li>Built for friends</li>
              <li>Interactive puzzle-based format</li>
              <li>Simple decoding challenges</li>
              <li>Enigma-inspired codebreaking</li>
              <li>Introductory quantum optics</li>
              <li>Basic steganography concepts</li>
            </ul>
          </div>

          <div className="case-block">
            <h2>Project Goals</h2>
            <p>
              Create a fun and unusual interactive experience, explore new
              ideas through code, and make technical concepts feel more
              accessible in a playful setting.
            </p>
          </div>

          <div className="case-block">
            <h2>Stego Code</h2>
            <a
              href="https://github.com/milan-bueki/steganography"
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn--ghost"
            >
              View code on GitHub <span aria-hidden="true">↗</span>
            </a>
          </div>
        </>
      }
    >
      <section>
        <h2>Overview</h2>
        <p>
          This project is an interactive quiz and puzzle experience that I
          created for friends. The goal was not to build a standard quiz, but
          something more playful, memorable, and curiosity-driven.
        </p>
        <p>
          Instead of using only classic question-and-answer patterns, I
          designed the project as a small exploration space where players can
          engage with unusual ideas in a light and accessible way. It combines
          entertainment with experimentation and turns technical topics into
          something more interactive.
        </p>

        <div className="case-callout">
          <h3>Try the Quiz</h3>
          <p>
            The project can also be explored directly through the live quiz
            interface. Open the interactive experience and work through the
            different challenges yourself. The quiz is in German, so if you
            don’t speak German, you might find it difficult to give it a go.
          </p>
          <Link to="/diary" className="btn">
            Open the Quiz Challenge <span className="btn-arrow" aria-hidden="true">→</span>
          </Link>
        </div>
      </section>

      <section>
        <h2>Concept</h2>
        <p>
          The quiz combines classic interaction with small challenge-based
          tasks. Players do not just select answers, but also explore puzzles
          inspired by technical and scientific topics that would not usually
          appear in a casual quiz environment.
        </p>
        <p>
          The intention was to make the experience feel personal and fun for
          friends while also using it as a way to experiment with new ideas. I
          liked the challenge of building something that feels playful on the
          surface, but still contains meaningful concepts underneath.
        </p>
      </section>

      <section>
        <h2>Topics Included</h2>
        <p>
          The project includes simple decoding tasks, small Enigma-inspired
          codebreaking elements, introductory quantum optics ideas, and
          lightweight steganography concepts. Each topic was presented in a
          simplified and approachable format so that it feels interesting
          rather than overwhelming.
        </p>
        <p>
          This mix gave the quiz a stronger identity than a normal trivia app.
          It became less about general knowledge and more about curiosity,
          pattern recognition, and discovering unfamiliar concepts through
          interaction.
        </p>
      </section>

      <section>
        <h2>Technical Implementation</h2>
        <p>
          The application was built with React and structured into reusable
          components so that different sections, puzzles, and interactions
          could be handled in a clean way. State management was used to
          control progress, responses, and transitions between the different
          parts of the experience.
        </p>
        <p>
          Building the project helped me practice dynamic rendering, event
          handling, component organization, and user-flow design. It also
          showed how even a relatively small web project benefits from clear
          structure and modular thinking.
        </p>
      </section>

      <section>
        <h2>What I Learned</h2>
        <p>
          Through this project, I learned more than just React mechanics. I
          also learned how to turn technical interests into something engaging
          and understandable for other people. Designing the quiz for friends
          forced me to think more about clarity, pacing, and how difficult
          something should feel.
        </p>
        <p>
          I especially liked the idea of using code as a medium for
          exploration. The project showed me that web development can be a
          good way to share curiosity and present unusual topics in a more
          memorable and interactive format.
        </p>
      </section>

      <section>
        <h2>Next Steps</h2>
        <p>
          In the future, I would like to expand the project with more puzzle
          types, stronger visual feedback, smoother transitions, and a more
          polished overall presentation. Features like hints, score tracking,
          timers, and categories would make the experience feel even more
          complete.
        </p>
        <p>
          Long term, I can imagine using this type of project as a reusable
          format for interactive mini-learning experiences that combine problem
          solving, creativity, and technical topics in a lightweight but
          engaging way.
        </p>
      </section>
    </CaseStudy>
  );
}
