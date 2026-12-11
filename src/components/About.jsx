import { motion } from "framer-motion";
import {
  GraduationCap,
  Target,
  Lightbulb,
  Compass,
  Sparkles,
  Code2,
} from "lucide-react";
import "../styles/About.css";

const fadeUp = {
  hidden: { opacity: 0, y: 24 },
  visible: (i) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.5, delay: i * 0.08 },
  }),
};

const aboutCards = [
  {
    id: "education",
    icon: GraduationCap,
    title: "Education",
    content: (
      <>
        <p className="about-degree">B.Tech in Computer Science &amp; Engineering</p>
        <p className="about-institution">
          Krishna University College of Engineering and Technology
        </p>
        <div className="about-meta-row">
          <span className="about-badge">CGPA: 8.5</span>
          <span className="about-badge">2021 – 2024</span>
          <span className="about-badge">Andhra Pradesh</span>
        </div>
      </>
    ),
  },
  {
    id: "career-interests",
    icon: Compass,
    title: "Career Interests",
    list: [
      "Python & Full-Stack Web Development",
      "Data Engineering & ETL Pipelines",
      "System Analysis & Quality Validation",
      "RESTful API & Backend Architecture",
    ],
  },
  {
    id: "technical-interests",
    icon: Code2,
    title: "Technical Interests",
    list: [
      "Scalable Web Apps with React & FastAPI / Node.js",
      "Cloud Data Warehousing with Snowflake",
      "SQL Analytics, Stored Procedures & Optimization",
      "Clean, Maintainable OOP Design",
    ],
  },
  {
    id: "strengths",
    icon: Lightbulb,
    title: "Professional Strengths",
    list: [
      "Strong Python Programming & OOP Fundamentals",
      "Solid Knowledge of Data Structures & SQL",
      "Analytical & Problem-Solving Mindset",
      "Cross-Team Collaboration & Requirements Analysis",
    ],
  },
  {
    id: "objectives",
    icon: Target,
    title: "Career Objectives",
    description:
      "Eager to contribute to real-world engineering teams as a Software Developer or Data Engineer—building reliable, scalable, database-driven applications while continuously learning modern technologies.",
  },
];

function About() {
  return (
    <section id="about" className="portfolio-section about-section">
      <motion.div
        className="section-header"
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-60px" }}
        transition={{ duration: 0.5 }}
      >
        <span className="section-eyebrow">Get To Know Me</span>
        <h2 className="section-title">
          About <span>Me</span>
        </h2>
      </motion.div>

      <motion.div
        className="section-card about-intro-card"
        custom={0}
        variants={fadeUp}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: "-50px" }}
      >
        <div className="about-intro-header">
          <div className="card-icon-badge">
            <Sparkles size={22} />
          </div>
          <h3>Professional Introduction</h3>
        </div>
        <p className="about-intro-text">
          I am a Computer Science Engineering graduate based in Hyderabad, India,
          with a strong foundation in Python programming, Object-Oriented
          Programming (OOP), Data Structures, SQL, and full-stack web
          development. Through my experience as a System Analyst Trainee and Data
          Engineering Intern—alongside full-stack and analytics projects—I bring
          hands-on expertise in building RESTful APIs, data pipelines, and
          database-driven applications.
        </p>
      </motion.div>

      <div className="about-cards-grid">
        {aboutCards.map((card, index) => {
          const Icon = card.icon;
          return (
            <motion.div
              key={card.id}
              className="section-card about-detail-card"
              custom={index + 1}
              variants={fadeUp}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: "-50px" }}
            >
              <div className="about-card-top">
                <div className="card-icon-badge">
                  <Icon size={20} />
                </div>
                <h3>{card.title}</h3>
              </div>
              {card.content && card.content}
              {card.description && (
                <p className="about-card-desc">{card.description}</p>
              )}
              {card.list && (
                <ul className="about-card-list">
                  {card.list.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              )}
            </motion.div>
          );
        })}
      </div>
    </section>
  );
}

export default About;
