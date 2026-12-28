import { lazy, Suspense } from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";

import Layout from "./components/Layout/Layout";
import Hero from "./components/Hero/Hero";
import Focus from "./components/Focus/Focus";
import Projects from "./components/Projects/Projects";
import ProjectPages from "./components/Projects/ProjectPages/ProjectPages";
import Contact from "./components/Contact/Contact";
import PortfolioProject from "./components/Projects/ProjectDetails/PortfolioProject/PortfolioProject";
import Quiz from "./components/Projects/ProjectDetails/Quiz/Quiz";
import QMunicateWebsite from "./components/Projects/ProjectDetails/QMunicateWebsite/QMunicateWebsite";
import Wetter from "./components/Wetter/Wetter";
import Birthday from "./components/Birthday/Birthday";

// Separate chunk: keeps KaTeX (JS, CSS, fonts) out of the bundle every other page loads.
const DiaryPage = lazy(() => import("./components/DiaryPage/DiaryPage"));

// Previous global wrapper, kept so the birthday page renders exactly as before.
const legacyPageStyle = {
  fontFamily: "'Segoe UI', Tahoma, Geneva, Verdana, sans-serif",
  maxWidth: "100vw",
  margin: 0,
  padding: 0,
  color: "#ddd",
  backgroundColor: "#121212",
  minHeight: "100vh",
  boxSizing: "border-box",
  overflowX: "hidden",
};

function Home() {
  return (
    <>
      <title>Milan Büki · Cyber Security Student</title>
      <Hero />
      <Focus />
      <Projects />
      <Contact />
    </>
  );
}

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<Layout><Home /></Layout>} />
        <Route path="/projects" element={<Layout><ProjectPages /></Layout>} />
        <Route path="/projects/portfolio" element={<Layout><PortfolioProject /></Layout>} />
        <Route path="/projects/quiz" element={<Layout><Quiz /></Layout>} />
        <Route path="/projects/qmunicate" element={<Layout><QMunicateWebsite /></Layout>} />
        <Route path="/wetter" element={<Layout><Wetter /></Layout>} />
        <Route
          path="/diary"
          element={
            <Layout>
              <title>Dietrichs Tagebuch</title>
              <Suspense fallback={null}>
                <DiaryPage />
              </Suspense>
            </Layout>
          }
        />

        {/* Hidden page: reachable by URL only, not linked in the navigation */}
        <Route
          path="/happy-birthday-KaiKai"
          element={
            <div style={legacyPageStyle}>
              <Birthday />
            </div>
          }
        />
      </Routes>
    </Router>
  );
}

export default App;
