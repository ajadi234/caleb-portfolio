import { motion } from "framer-motion";
import { ArrowDown, ArrowUpRight, Code2 } from "lucide-react";

import HeroScene from "../three/HeroScene";

const Hero = () => {
  return (
    <section className="hero" id="home">
      <div className="hero-grid"></div>

      <div className="hero-content">
        <motion.div
          className="availability"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
        >
          <span className="status-dot"></span>
          OPEN TO OPPORTUNITIES
        </motion.div>

        <motion.p
          className="hero-intro"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.2 }}
        >
          HELLO, I'M
        </motion.p>

        <motion.h1
          initial={{ opacity: 0, y: 60 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9 }}
        >
          Caleb <span>Ajadi.</span>
          <br />
          Full-Stack
          <br />
          Developer.
        </motion.h1>

        <motion.p
          className="hero-description"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4, duration: 0.8 }}
        >
          I build modern web applications, design reliable
          backend systems, and transform ideas into practical
          digital products. I enjoy solving real-world problems
          through clean code, thoughtful design, and technology.
        </motion.p>

        <motion.div
          className="hero-actions"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.6, duration: 0.8 }}
        >
          <a href="#projects" className="primary-btn">
            Explore My Work
            <ArrowUpRight size={18} />
          </a>

          <a
            href="https://github.com/ajadi234"
            target="_blank"
            rel="noreferrer"
            className="secondary-btn"
          >
            <Code2 size={18} />
            GitHub
          </a>
        </motion.div>
      </div>

      <motion.div
        className="hero-visual"
        initial={{ opacity: 0, scale: 0.85 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 1.2, delay: 0.3 }}
      >
        <HeroScene />
      </motion.div>

      <div className="hero-bottom">
        <div>
          <span className="hero-number">01 / 05</span>
          <span> INTRODUCTION</span>
        </div>

        <a href="#about">
          SCROLL TO EXPLORE
          <ArrowDown size={15} />
        </a>
      </div>
    </section>
  );
};

export default Hero;