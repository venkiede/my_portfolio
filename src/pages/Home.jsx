
import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { useLocation, useNavigate } from "react-router-dom";

import {
  ArrowLeft,
  House,
  Sun,
  Moon,
  Code2,
  Database,
  Atom,
} from "lucide-react";

import Navigation from "../components/Navigation";
import { navigationItems } from "../constants/navigation";
import About from "../components/About";
import Skills from "../components/Skills";
import Projects from "../components/Projects";
import Experience from "../components/Experience";
import Contact from "../components/Contact";
import "../styles/Home.css";

function Home() {
  const [darkMode, setDarkMode] = useState(false);
  const location = useLocation();
  const navigate = useNavigate();
  const route = navigationItems.find((item) => item.link === location.pathname) || navigationItems[0];
  const activeSection = route.id;

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "auto" });
  }, [location.pathname]);

  const handleBack = () => {
    if (window.history.length > 1) {
      navigate(-1);
    } else {
      navigate("/");
    }
  };

  const pageContent = {
    home: <HomeHero />,
    about: <About />,
    skills: <Skills />,
    projects: <Projects />,
    experience: <Experience />,
    contact: <Contact />,
  }[activeSection];

  return (
    <main className={`home-page ${darkMode ? "dark-mode" : ""}`}>

      {/* Background Decorations */}

      <div className="background-decoration">
        <div className="dot-pattern dot-one" />
        <div className="dot-pattern dot-two" />
        <div className="background-circle circle-one" />
        <div className="background-circle circle-two" />
      </div>

      {/* Header */}

      <header className="home-header">

        <div className="header-left">

          <button
            className="header-icon back-button"
            onClick={handleBack}
            aria-label="Go back"
          >
            <ArrowLeft />
          </button>

          <button
            className="header-icon home-header-icon"
            onClick={() => navigate("/")}
            aria-label="Home"
          >
            <House />
          </button>

          <div className="header-divider" />

          <span className="current-page-name">{route.name}</span>

        </div>

        <Navigation activeSection={activeSection} />

        {/* Theme Toggle */}

        <div className="theme-toggle" role="group" aria-label="Color theme">

          <button
            className={!darkMode ? "theme-active" : ""}
            onClick={() => setDarkMode(false)}
            aria-label="Light mode"
          >
            <Sun />
          </button>

          <button
            className={darkMode ? "theme-active" : ""}
            onClick={() => setDarkMode(true)}
            aria-label="Dark mode"
          >
            <Moon />
          </button>

        </div>

      </header>

      <AnimatePresence mode="wait" initial={false}>
        <motion.div key={activeSection} className="route-page" initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -8 }} transition={{ duration: 0.32, ease: "easeOut" }}>
          {pageContent}
        </motion.div>
      </AnimatePresence>

    </main>
  );
}

function HomeHero() {
  return <section id="home" className="home-hero">

        {/* Introduction */}

        <motion.div
          className="hero-left"
          initial={{ opacity: 0, x: -35 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8 }}
        >

          <div className="availability-badge">
            <span className="availability-dot" />
            Open to opportunities
          </div>

          <p className="hero-greeting">
            Hello I'm
          </p>

          <h1 className="hero-name">
            Ede
            <br />
            Venkateswara Rao
          </h1>

          <h2 className="hero-tagline">
            Something what I can able to do and what I want to do
          </h2>

          <p className="hero-description">
            I am a passionate Software Developer with expertise in
            Python, React, and Data Engineering. I love solving
            real-world problems and building scalable solutions.
          </p>

        </motion.div>

        {/* Profile Section */}

        <motion.div
          className="hero-right"
          initial={{ opacity: 0, scale: 0.85 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1 }}
        >

          <div className="profile-decoration">

            <div className="profile-shape shape-one" />
            <div className="profile-shape shape-two" />
            <div className="profile-shape shape-three" />

            <div className="profile-circle">

              <img
                src="/profileImage.png"
                alt="Ede Venkateswara Rao"
                className="profile-image"
              />

            </div>

            {/* Technology Icons */}

            <div className="tech-icon tech-code">
              <Code2 />
            </div>

            <div className="tech-icon tech-react">
              <Atom />
            </div>

            <div className="tech-icon tech-python">
              <span>Py</span>
            </div>

            <div className="tech-icon tech-database">
              <Database />
            </div>

          </div>

        </motion.div>

      </section>;
}

export default Home;
