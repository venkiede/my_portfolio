import { motion } from "framer-motion";
import {
  Code2,
  Layout,
  Server,
  Database,
  Workflow,
  BarChart3,
  Wrench,
  Cpu,
  Terminal,
  Globe,
  Layers,
  GitBranch,
  FileCode2,
  Cloud,
  Sparkles,
  CheckCircle2,
} from "lucide-react";
import "../styles/Skills.css";

const skillCategories = [
  {
    title: "Programming Languages",
    icon: Code2,
    skills: [
      { name: "Python", icon: Terminal },
      { name: "JavaScript", icon: FileCode2 },
      { name: "SQL", icon: Database },
    ],
  },
  {
    title: "Frontend Development",
    icon: Layout,
    skills: [
      { name: "React.js", icon: Sparkles },
      { name: "Tailwind CSS", icon: Layout },
      { name: "HTML5 & CSS3", icon: Globe },
    ],
  },
  {
    title: "Backend Development",
    icon: Server,
    skills: [
      { name: "FastAPI", icon: Server },
      { name: "Django", icon: Layers },
      { name: "Node.js", icon: Cpu },
      { name: "Express.js", icon: Server },
      { name: "RESTful APIs", icon: Globe },
    ],
  },
  {
    title: "Databases",
    icon: Database,
    skills: [
      { name: "MySQL", icon: Database },
      { name: "MongoDB", icon: Database },
      { name: "Snowflake", icon: Cloud },
    ],
  },
  {
    title: "Data Engineering",
    icon: Workflow,
    skills: [
      { name: "Data Pipelines", icon: Workflow },
      { name: "ETL / ELT Concepts", icon: Layers },
      { name: "Data Transformation", icon: Cpu },
      { name: "Data Warehousing", icon: Cloud },
    ],
  },
  {
    title: "Data Analytics",
    icon: BarChart3,
    skills: [
      { name: "Joins & Aggregations", icon: BarChart3 },
      { name: "Stored Procedures", icon: FileCode2 },
      { name: "User-Defined Functions", icon: Code2 },
      { name: "Data Validation", icon: CheckCircle2 },
    ],
  },
  {
    title: "Developer Tools",
    icon: Wrench,
    skills: [
      { name: "Git", icon: GitBranch },
      { name: "GitHub", icon: GitBranch },
      { name: "Jupyter Notebook", icon: Terminal },
      { name: "Python IDLE", icon: Terminal },
      { name: "Render & Netlify", icon: Cloud },
    ],
  },
  {
    title: "Other Technical Skills",
    icon: Cpu,
    skills: [
      { name: "OOP Principles", icon: Layers },
      { name: "Data Structures", icon: Cpu },
      { name: "Functional Testing", icon: CheckCircle2 },
      { name: "Workflow Documentation", icon: FileCode2 },
    ],
  },
];

const containerVariants = {
  hidden: {},
  visible: {
    transition: { staggerChildren: 0.06 },
  },
};

const cardVariants = {
  hidden: { opacity: 0, y: 22 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.45 },
  },
};

function Skills() {
  return (
    <section id="skills" className="portfolio-section skills-section">
      <motion.div
        className="section-header"
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-60px" }}
        transition={{ duration: 0.5 }}
      >
        <span className="section-eyebrow">Technical Toolkit</span>
        <h2 className="section-title">
          Technical <span>Skills</span>
        </h2>
      </motion.div>

      <motion.div
        className="skills-categories-grid"
        variants={containerVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: "-50px" }}
      >
        {skillCategories.map((category) => {
          const CategoryIcon = category.icon;
          return (
            <motion.div
              key={category.title}
              className="section-card skill-category-card"
              variants={cardVariants}
            >
              <div className="skill-category-header">
                <div className="card-icon-badge">
                  <CategoryIcon size={20} />
                </div>
                <h3>{category.title}</h3>
              </div>

              <div className="skill-items-grid">
                {category.skills.map((skill) => {
                  const SkillIcon = skill.icon;
                  return (
                    <div key={skill.name} className="skill-item-card">
                      <SkillIcon size={16} className="skill-item-icon" />
                      <span>{skill.name}</span>
                    </div>
                  );
                })}
              </div>
            </motion.div>
          );
        })}
      </motion.div>
    </section>
  );
}

export default Skills;
