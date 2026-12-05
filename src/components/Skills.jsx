
import { motion } from "framer-motion";
import {
  Code2,
  Server,
  Database,
  Wrench,
} from "lucide-react";

const skillGroups = [
  {
    title: "Frontend Development",
    description: "Building responsive and interactive user interfaces.",
    Icon: Code2,
    skills: ["HTML", "CSS", "JavaScript", "React"],
  },
  {
    title: "Backend Development",
    description: "Building application logic, APIs and server-side systems.",
    Icon: Server,
    skills: ["Python", "Django", "Django REST Framework", "Node.js"],
  },
  {
    title: "Database Management",
    description: "Organising, storing and managing application data.",
    Icon: Database,
    skills: ["PostgreSQL", "MongoDB", "SQL"],
  },
  {
    title: "Tools & Deployment",
    description: "Working with development tools and deployment platforms.",
    Icon: Wrench,
    skills: [
      "Git",
      "GitHub",
      "Postman",
      "Render",
      "Netlify",
      "Cloudinary",
    ],
  },
];

const Skills = () => {
  return (
    <section className="skills-section" id="skills">
      <div className="skills-container">
        <motion.div
          className="skills-heading"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
        >
          <span className="section-eyebrow">
            MY TECHNICAL TOOLKIT
          </span>

          <h2>
            Technologies I use to <span>build and create.</span>
          </h2>

          <p>
            A collection of technologies and tools I use to
            develop web applications, build backend systems and
            solve practical problems.
          </p>
        </motion.div>

        <div className="skills-grid">
          {skillGroups.map((group, index) => {
            const Icon = group.Icon;

            return (
              <motion.article
                className="skill-card"
                key={group.title}
                initial={{ opacity: 0, y: 35 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{
                  duration: 0.6,
                  delay: index * 0.12,
                }}
              >
                <div className="skill-card-top">
                  <div className="skill-icon">
                    <Icon size={23} />
                  </div>

                  <span>0{index + 1}</span>
                </div>

                <h3>{group.title}</h3>

                <p>{group.description}</p>

                <div className="skill-tags">
                  {group.skills.map((skill) => (
                    <span key={skill}>{skill}</span>
                  ))}
                </div>

                <div className="skill-card-line" />
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default Skills;
