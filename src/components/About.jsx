
import { motion } from "framer-motion";
import {
  ArrowUpRight,
  Code2,
  Laptop,
  Lightbulb,
  Rocket,
} from "lucide-react";

const highlights = [
  {
    icon: Code2,
    title: "Clean Development",
    description:
      "Building organized, maintainable and practical software solutions.",
  },
  {
    icon: Laptop,
    title: "Web Development",
    description:
      "Creating responsive websites and useful digital experiences.",
  },
  {
    icon: Lightbulb,
    title: "Problem Solving",
    description:
      "Turning real-world problems into functional technology solutions.",
  },
  {
    icon: Rocket,
    title: "Continuous Growth",
    description:
      "Learning new technologies and improving through hands-on projects.",
  },
];

const About = () => {
  return (
    <section className="about-section" id="about">
      <div className="about-container">

        <motion.div
          className="about-heading"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
        >
          <p className="section-label">GET TO KNOW ME</p>
          <h2>
            About <span>Me.</span>
          </h2>
        </motion.div>

        <div className="about-content">
          <motion.div
            className="about-text"
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <p className="about-intro">
              I'm <span>Caleb Ajadi</span>, a Software Engineering
              student and aspiring software developer passionate
              about building technology that solves real problems.
            </p>

            <p>
              My journey into technology is driven by curiosity,
              creativity, and a desire to turn ideas into useful
              digital products. I enjoy exploring both frontend
              and backend development while continuously improving
              my engineering skills.
            </p>

            <p>
              Through hands-on projects, I'm gaining experience
              building web applications, management systems,
              booking platforms, and interactive digital experiences.
            </p>

            <a href="#projects" className="about-link">
              Explore My Projects
              <ArrowUpRight size={18} />
            </a>
          </motion.div>

          <motion.div
            className="about-highlights"
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            {highlights.map((item, index) => {
              const Icon = item.icon;

              return (
                <div className="highlight-card" key={index}>
                  <div className="highlight-icon">
                    <Icon size={22} />
                  </div>

                  <div>
                    <h3>{item.title}</h3>
                    <p>{item.description}</p>
                  </div>
                </div>
              );
            })}
          </motion.div>
        </div>

        <div className="about-bottom">
          <span>01 — ABOUT</span>
          <span>CURIOUS MIND. CREATIVE BUILDER. PROBLEM SOLVER.</span>
        </div>

      </div>
    </section>
  );
};

export default About;
