import { useState } from "react";
import { motion } from "framer-motion";
import {
  CheckCircle2,
  ChevronDown,
  ExternalLink,
  Layers,
  Wrench,
} from "lucide-react";
import "../styles/Projects.css";

// Add the LinkedIn video post URL here when it is available.
const retailWalkthroughUrl = "https://lnkd.in/p/dguCtr5m";

function LinkedInIcon({ size = 16 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14Zm-11.8 7.2H4.8V19h2.4v-8.8ZM6 5.7a1.4 1.4 0 1 0 0 2.8 1.4 1.4 0 0 0 0-2.8ZM19.2 13c0-2.7-1.4-4-3.3-4a2.9 2.9 0 0 0-2.6 1.4v-1.2h-2.4V19h2.4v-4.4c0-1.2.2-2.4 1.7-2.4s1.5 1.4 1.5 2.5V19h2.5l.2-6Z" />
    </svg>
  );
}

const projects = [
  {
    id: "manufacturing-enterprise-portal",
    title: "Manufacturing Enterprise Portal",
    introduction:
      "An enterprise web application designed to centralize manufacturing operations, production tracking and business workflows.",
    problem:
      "Manufacturing teams need a centralized platform to monitor production, projects, quality, supply chain and compliance activities.",
    contributions: [
      "Contributed to the API service layer.",
      "Improved mobile responsiveness for Quality and Production modules.",
      "Worked on frontend-backend integration.",
      "Helped resolve deployment routing issues.",
    ],
    decisions: [
      "FastAPI, React, Pydantic and Axios.",
      "Tailwind CSS and Recharts.",
      "Modular API integration and role-based access control.",
    ],
    challenges: [
      "Addressed deployment routing issues using flat API paths and Netlify redirects.",
      "Improved mobile usability of Quality and Production modules.",
    ],
    technologies: [
      "FastAPI", "React", "Pydantic", "Axios", "Tailwind CSS", "Recharts",
    ],
    liveLink: "https://supply-chain-portal-portal.netlify.app/",
  },
  {
    id: "employee-management-system",
    title: "Employee Management System",
    introduction:
      "A full-stack application for managing employee information and simplifying everyday employee administration.",
    problem:
      "Organizations need a simple way to manage employee records and perform employee-related operations.",
    contributions: [
      "Developed frontend components using React.",
      "Built backend APIs using Node.js and Express.js.",
      "Integrated MongoDB using Mongoose.",
      "Implemented employee-related CRUD operations.",
    ],
    decisions: [
      "React.js, Node.js and Express.js.",
      "MongoDB, Mongoose and REST APIs.",
      "MVC-style architecture and CORS.",
    ],
    challenges: [
      "Organized backend responsibilities using an MVC-style structure.",
      "Connected frontend operations with REST APIs.",
      "Handled cross-origin requests between frontend and backend.",
    ],
    technologies: [
      "React.js", "Node.js", "Express.js", "MongoDB", "Mongoose", "REST APIs",
    ],
    liveLink: "https://employee-dashboard-using-rest-api.netlify.app/",
  },
  {
    id: "retail-sales-analytics",
    title: "Retail Sales Analytics & Customer Insights",
    introduction:
      "A SQL-based analytics project that explores retail transactions to identify sales trends, product performance and customer insights.",
    problem:
      "Retail analysts and business teams need meaningful insights from transaction data to understand sales and product performance.",
    contributions: [
      "Analyzed 1,000+ retail transactions.",
      "Worked with data covering 15 products.",
      "Developed SQL queries to extract meaningful business insights.",
      "Analyzed product-level performance and sales trends.",
    ],
    decisions: [
      "SQL joins and GROUP BY.",
      "Aggregate functions and window functions.",
      "Analytical queries for sales and product performance.",
    ],
    challenges: [
      "Combined transaction data for meaningful analysis.",
      "Calculated relevant metrics and structured queries to identify sales trends and product performance.",
    ],
    technologies: ["SQL", "Joins", "GROUP BY", "Aggregate functions", "Window functions"],
    walkthroughUrl: retailWalkthroughUrl,
  },
];

const containerVariants = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.12 } },
};

const cardVariants = {
  hidden: { opacity: 0, y: 26 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.5 },
  },
};

function CaseStudyGroup({ title, icon: Icon, items }) {
  return (
    <section className="case-study-group">
      <h4><Icon size={16} aria-hidden="true" />{title}</h4>
      <ul>
        {items.map((item) => <li key={item}>{item}</li>)}
      </ul>
    </section>
  );
}

function Projects() {
  const [openCaseStudy, setOpenCaseStudy] = useState(null);

  return (
    <section id="projects" className="portfolio-section projects-section">
      <motion.div
        className="section-header"
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-60px" }}
        transition={{ duration: 0.5 }}
      >
        <span className="section-eyebrow">Featured Work</span>
        <h2 className="section-title">My <span>Projects</span></h2>
      </motion.div>

      <motion.div
        className="projects-grid"
        variants={containerVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: "-50px" }}
      >
        {projects.map((project) => {
          const isOpen = openCaseStudy === project.id;
          const detailsId = `${project.id}-case-study`;

          return (
            <motion.article
              key={project.id}
              className={`section-card project-card${isOpen ? " is-expanded" : ""}`}
              variants={cardVariants}
            >
              <div className="project-card-header">
                <div className="card-icon-badge"><Layers size={22} /></div>
                <h3>{project.title}</h3>
              </div>

              <p className="project-description">{project.introduction}</p>

              <div className="project-tech-badges" aria-label="Technologies">
                {project.technologies.map((tech) => (
                  <span key={tech} className="tech-badge">{tech}</span>
                ))}
              </div>

              <div className="project-actions">
                <button
                  type="button"
                  className="project-btn project-btn-primary"
                  aria-expanded={isOpen}
                  aria-controls={detailsId}
                  onClick={() => setOpenCaseStudy(isOpen ? null : project.id)}
                >
                  {isOpen ? "Hide" : "Know More"}
                  <ChevronDown size={16} className={isOpen ? "case-study-chevron is-open" : "case-study-chevron"} />
                </button>

                {project.liveLink && (
                  <a
                    href={project.liveLink}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="project-btn project-btn-secondary"
                  >
                    Live Demo <ExternalLink size={15} />
                  </a>
                )}

                {project.walkthroughUrl && (
                  <a
                    href={project.walkthroughUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="project-btn project-btn-secondary"
                  >
                    <LinkedInIcon /> Watch Project Walkthrough <ExternalLink size={15} />
                  </a>
                )}
              </div>

              {isOpen && (
                <div className="project-case-study" id={detailsId}>
                  <CaseStudyGroup title="Problem & Intended Users" icon={CheckCircle2} items={[project.problem]} />
                  <CaseStudyGroup title="My Role & Personal Contributions" icon={Wrench} items={project.contributions} />
                  <CaseStudyGroup title="Main Technical Decisions" icon={Layers} items={project.decisions} />
                  <CaseStudyGroup title="Challenges & Solutions" icon={CheckCircle2} items={project.challenges} />
                </div>
              )}
            </motion.article>
          );
        })}
      </motion.div>
    </section>
  );
}

export default Projects;
