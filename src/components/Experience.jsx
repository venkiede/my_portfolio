import { motion } from "framer-motion";
import { Building2, Calendar, Award, Briefcase } from "lucide-react";
import "../styles/Experience.css";

const experiences = [
  {
    organization: "Makro Group",
    title: "System Analyst Trainee",
    from: "July 2026",
    to: "Present",
    responsibilities: [
      "Performed functional testing of business applications, identified system issues, and validated application functionality against business requirements.",
      "Prepared and maintained reports on application issues, testing results, and resolution status.",
      "Collaborated with developers to communicate technical issues, clarify requirements, and coordinate fixes.",
      "Documented application workflows and testing observations to support process improvement and end-user assistance.",
    ],
    technologies: [
      "Functional Testing",
      "System Analysis",
      "Requirements Validation",
      "Issue Reporting",
      "Workflow Documentation",
    ],
  },
  {
    organization: "Boolean Data Systems",
    title: "Data Engineering Intern",
    from: "March 2026",
    to: "May 2026",
    responsibilities: [
      "Contributed to developing data pipelines to process and transform raw data into structured datasets for analysis.",
      "Worked with Snowflake cloud data warehouse to manage and organize data in development and testing environments.",
      "Applied Python, SQL, and Snowflake concepts to perform data-related tasks and workflow management.",
      "Gained practical exposure to ETL/ELT workflows, data warehousing concepts, and database operations.",
    ],
    technologies: [
      "Python",
      "SQL",
      "Snowflake",
      "ETL / ELT",
      "Data Pipelines",
      "Data Warehousing",
    ],
  },
];

const certifications = [
  {
    title: "Python Full Stack Developer",
    issuer: "VCUBE Software Solutions",
  },
  {
    title: "Python for Beginners",
    issuer: "SkillUp by Simplilearn",
  },
  {
    title: "NCC 'C' Certificate Holder",
    issuer: "National Cadet Corps (Leadership & Discipline)",
  },
];

const fadeUp = {
  hidden: { opacity: 0, y: 24 },
  visible: (i) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.5, delay: i * 0.1 },
  }),
};

function Experience() {
  return (
    <section id="experience" className="portfolio-section experience-section">
      <motion.div
        className="section-header"
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-60px" }}
        transition={{ duration: 0.5 }}
      >
        <span className="section-eyebrow">Professional Journey</span>
        <h2 className="section-title">
          Work <span>Experience</span>
        </h2>
      </motion.div>

      <div className="experience-timeline">
        {experiences.map((exp, index) => (
          <motion.div
            key={`${exp.organization}-${exp.title}`}
            className="timeline-item"
            custom={index}
            variants={fadeUp}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-50px" }}
          >
            <div className="timeline-indicator" aria-hidden="true">
              <span className="timeline-dot" />
            </div>

            <div className="section-card experience-card">
              <div className="experience-card-header">
                <div>
                  <h3 className="experience-role">{exp.title}</h3>
                  <div className="experience-org">
                    <Building2 size={17} />
                    <span>{exp.organization}</span>
                  </div>
                </div>

                <div className="experience-period" aria-label={`From ${exp.from} to ${exp.to}`}>
                  <Calendar size={15} />
                  <span><small>From</small>{exp.from}</span>
                  <span className="experience-date-separator" aria-hidden="true">→</span>
                  <span><small>To</small>{exp.to}</span>
                </div>
              </div>

              <div className="experience-block">
                <h4>
                  <Briefcase size={15} /> Roles &amp; Responsibilities
                </h4>
                <ul>
                  {exp.responsibilities.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </div>

              <div className="experience-tech">
                {exp.technologies.map((tech) => (
                  <span key={tech} className="tech-badge">
                    {tech}
                  </span>
                ))}
              </div>
            </div>
          </motion.div>
        ))}
      </div>

      <motion.div
        className="certifications-wrapper"
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-50px" }}
        transition={{ duration: 0.5 }}
      >
        <h3 className="subsection-heading">Certifications &amp; Achievements</h3>
        <div className="certifications-grid">
          {certifications.map((cert) => (
            <div key={cert.title} className="section-card certification-card">
              <div className="card-icon-badge">
                <Award size={20} />
              </div>
              <div>
                <h4>{cert.title}</h4>
                <p>{cert.issuer}</p>
              </div>
            </div>
          ))}
        </div>
      </motion.div>
    </section>
  );
}

export default Experience;
