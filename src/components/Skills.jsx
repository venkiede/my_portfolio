import { motion } from "framer-motion";
import {
  Code2,
  Server, Leaf, Snowflake, Workflow, ArrowLeftRight, Shuffle, Warehouse,
  Combine, DatabaseZap, SquareFunction, ShieldCheck, GitBranch,
  NotebookTabs, CodeXml, CloudUpload, Boxes, Network, TestTubeDiagonal,
  FileText, Terminal, FileCode2, Database, Layout, Sparkles, Globe, Cpu,
  Wrench, BarChart3, Paintbrush, Zap, Layers, Route, Webhook,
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
    { name: "Tailwind CSS", icon: Paintbrush },
    { name: "HTML5 & CSS3", icon: Globe },
  ],
},
{
  title: "Backend Development",
  icon: Server,
  skills: [
    { name: "FastAPI", icon: Zap },
    { name: "Django", icon: Layers },
    { name: "Node.js", icon: Cpu },
    { name: "Express.js", icon: Route },
    { name: "RESTful APIs", icon: Webhook },
  ],
},
{
  title: "Databases",
  icon: Database,
  skills: [
    { name: "MySQL", icon: Server },
    { name: "MongoDB", icon: Leaf },
    { name: "Snowflake", icon: Snowflake },
  ],
},
{
  title: "Data Engineering",
  icon: Workflow,
  skills: [
    { name: "Data Pipelines", icon: Workflow },
    { name: "ETL / ELT Concepts", icon: ArrowLeftRight },
    { name: "Data Transformation", icon: Shuffle },
    { name: "Data Warehousing", icon: Warehouse },
  ],
},
{
  title: "Data Analytics",
  icon: BarChart3,
  skills: [
    { name: "Joins & Aggregations", icon: Combine },
    { name: "Stored Procedures", icon: DatabaseZap },
    { name: "User-Defined Functions", icon: SquareFunction },
    { name: "Data Validation", icon: ShieldCheck },
  ],
},
{
  title: "Developer Tools",
  icon: Wrench,
  skills: [
    { name: "Git", icon: GitBranch },
    { name: "GitHub", icon: GitBranch },
    { name: "Jupyter Notebook", icon: NotebookTabs },
    { name: "Python IDLE", icon: CodeXml },
    { name: "Render & Netlify", icon: CloudUpload },
  ],
},
{
  title: "Other Technical Skills",
  icon: Cpu,
  skills: [
    { name: "OOP Principles", icon: Boxes },
    { name: "Data Structures", icon: Network },
    { name: "Functional Testing", icon: TestTubeDiagonal },
    { name: "Workflow Documentation", icon: FileText },
  ]
}];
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
