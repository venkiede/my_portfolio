import { motion } from "framer-motion";
import { ExternalLink, Layers, CheckCircle2, Wrench } from "lucide-react";
import "../styles/Projects.css";

const projects = [
  {
    title: "Manufacturing Enterprise Portal",
    description:
      "Full-stack Manufacturing Enterprise Portal built to centralize authentication, project management, and workflow automation.",
    problem:
      "Manufacturing teams need a unified platform to coordinate project lifecycles, authenticate users securely, and automate operational workflows.",
    technologies: [
      "React.js",
      "Tailwind CSS",
      "Python",
      "FastAPI",
      "MySQL",
      "REST APIs",
    ],
    contributions: [
      "Developed the full-stack application using Python, FastAPI, React.js, and MySQL.",
      "Built RESTful APIs for authentication, project management, and workflow automation.",
      "Applied OOP principles and structured programming techniques for maintainable backend services.",
    ],
    features: [
      "Role-aware authentication & secure access",
      "Project tracking & management interface",
      "Automated workflow endpoints",
    ],
    liveLink: "https://supply-chain-portal-portal.netlify.app/",
  },
  {
    title: "Employee Management System",
    description:
      "Full-stack employee management application supporting complete CRUD operations and modular frontend-backend integration.",
    problem:
      "Organizations require a responsive dashboard to create, view, update, and manage employee records reliably through structured APIs.",
    technologies: [
      "React.js",
      "Node.js",
      "Express.js",
      "MongoDB",
      "REST APIs",
    ],
    contributions: [
      "Built RESTful CRUD APIs using Node.js, Express.js, and MongoDB.",
      "Integrated React.js frontend with backend services using modular architecture.",
      "Implemented clean data management workflows for employee records.",
    ],
    features: [
      "Full CRUD employee operations",
      "Modular REST API integration",
      "Responsive management dashboard",
    ],
    liveLink: "https://employee-dashboard-using-rest-api.netlify.app/",
  },
  {
    title: "Retail Sales Analytics & Customer Insights",
    description:
      "SQL-based sales analytics system designed to process, validate, and extract insights from a retail dataset of 1,000+ transactions and 15 products.",
    problem:
      "Raw retail transaction logs make it difficult to spot sales trends, product performance, and data discrepancies without structured analytical queries.",
    technologies: ["MySQL", "SQL", "Stored Procedures", "UDFs"],
    contributions: [
      "Designed and implemented a SQL-based analytics solution for 1,000+ transactions across 15 products.",
      "Applied advanced SQL techniques including multi-table joins, aggregations, stored procedures, and user-defined functions.",
      "Identified sales trends and data discrepancies to support accurate business reporting.",
    ],
    features: [
      "Automated reporting via Stored Procedures",
      "Custom User-Defined Functions (UDFs)",
      "Sales trend & customer purchasing insights",
    ],
  },
];

const containerVariants = {
  hidden: {},
  visible: {
    transition: { staggerChildren: 0.12 },
  },
};

const cardVariants = {
  hidden: { opacity: 0, y: 26 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.5 },
  },
};

function Projects() {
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
        <h2 className="section-title">
          My <span>Projects</span>
        </h2>
      </motion.div>

      <motion.div
        className="projects-grid"
        variants={containerVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: "-50px" }}
      >
        {projects.map((project) => (
          <motion.article
            key={project.title}
            className="section-card project-card"
            variants={cardVariants}
          >
            <div className="project-summary">
              <div className="project-card-header">
                <div className="card-icon-badge">
                  <Layers size={22} />
                </div>
                <h3>{project.title}</h3>
              </div>

              <p className="project-description">{project.description}</p>

              <div className="project-block">
                <h4>Problem Solved</h4>
                <p>{project.problem}</p>
              </div>

              <div className="project-tech-badges">
                {project.technologies.map((tech) => (
                  <span key={tech} className="tech-badge">
                    {tech}
                  </span>
                ))}
              </div>

              {project.liveLink && (
                <div className="project-actions">
                  <a
                    href={project.liveLink}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="project-btn project-btn-primary"
                  >
                    <ExternalLink size={16} />
                    Live Demo
                  </a>
                </div>
              )}
            </div>

            <div className="project-details">
              <div className="project-block">
                <h4>
                  <Wrench size={15} /> My Contributions
                </h4>
                <ul>
                  {project.contributions.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </div>

              <div className="project-block">
                <h4>
                  <CheckCircle2 size={15} /> Key Features
                </h4>
                <ul>
                  {project.features.map((feat) => (
                    <li key={feat}>{feat}</li>
                  ))}
                </ul>
              </div>
            </div>
          </motion.article>
        ))}
      </motion.div>
    </section>
  );
}

export default Projects;
