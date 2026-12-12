import { lazy, Suspense } from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";

import Header from "./components/Header/Header";
import Hero from "./components/Hero/Hero";
import LatestProject from "./components/LatestProject/LatestProject";
import Projects from "./components/Projects/Projects";
import ProjectPages from "./components/Projects/ProjectPages/ProjectPages";
import Contact from "./components/Contact/Contact";
import Footer from "./components/Footer/Footer";
import PortfolioProject from "./components/Projects/ProjectDetails/PortfolioProject/PortfolioProject";
import Quiz from "./components/Projects/ProjectDetails/Quiz/Quiz";
import QMunicateWebsite from "./components/Projects/ProjectDetails/QMunicateWebsite/QMunicateWebsite";
import Wetter from "./components/Wetter/Wetter";
import Birthday from "./components/Birthday/Birthday";

// Separate chunk: keeps KaTeX (JS, CSS, fonts) out of the bundle every other page loads.
const DiaryPage = lazy(() => import("./components/DiaryPage/DiaryPage"));

const pageStyle = {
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

const withHeaderAndFooter = (content) => (
  <>
    <Header />
    {content}
    <Footer />
  </>
);

function App() {
  return (
    <Router>
      <div style={pageStyle}>
        <Routes>
          <Route
            path="/"
            element={withHeaderAndFooter(
              <>
                <Hero />
                <LatestProject />
                <Projects />
                <Contact />
              </>
            )}
          />
          <Route path="/projects" element={withHeaderAndFooter(<ProjectPages />)} />
          <Route
            path="/diary"
            element={
              <Suspense fallback={null}>
                <DiaryPage />
                <Footer />
              </Suspense>
            }
          />
          <Route path="/projects/portfolio" element={withHeaderAndFooter(<PortfolioProject />)} />
          <Route path="/projects/quiz" element={withHeaderAndFooter(<Quiz />)} />
          <Route path="/projects/qmunicate" element={withHeaderAndFooter(<QMunicateWebsite />)} />
          <Route path="/wetter" element={withHeaderAndFooter(<Wetter />)} />

          {/* Hidden page: reachable by URL only, not linked in the navigation */}
          <Route path="/happy-birthday-KayKay" element={<Birthday />} />
        </Routes>
      </div>
    </Router>
  );
}

export default App;
