import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  Briefcase,
  Building2,
  CalendarCheck,
  Camera,
  Minus,
  Plus,
  Sprout,
  Utensils,
} from "lucide-react";

const projects = [
  {
    title: "Felicomfort Farms Management System",
    category: "Farm management system",
    icon: Sprout,
    summary:
      "A full-stack system for managing piggery, poultry, fishery and cattle operations.",
    status: "Completed · Private repository",
    deployed: true,
    challenge:
      "Manual farm records make it hard to track livestock, weaning dates, inventory, staff and finances.",
    solution:
      "Built role-based dashboards for Administrator, CEO, Manager and Staff, with livestock, birth and weaning records, feed and inventory, staff approval, finance, reports and notifications.",
    tech: ["React", "JavaScript", "Python", "Django", "Django REST Framework", "PostgreSQL"],
  },
  {
    title: "Apartment Booking and Management System",
    category: "Booking platform",
    icon: Building2,
    summary:
      "A platform for discovering apartments and reserving them, currently in development.",
    status: "Still building",
    challenge:
      "Finding accommodation often means contacting property owners one by one to check availability and arrange payment.",
    solution:
      "Building the backend architecture, apartment discovery and booking workflows. Online payments and map-based discovery are planned.",
    tech: ["NestJS", "TypeScript"],
  },
  {
    title: "Orebz Studio",
    category: "Photography website",
    icon: Camera,
    summary:
      "A photography studio website with a gallery, services and booking contact, managed through a Django admin.",
    status: "Deployed",
    deployed: true,
    challenge:
      "The studio needed to show its work and manage photos without editing code, while large images were slowing the pages down.",
    solution:
      "Built a React (Vite) frontend with a Django backend, set up Cloudinary storage for uploaded photos, and deployed on Netlify and Render.",
    tech: ["React", "Vite", "Django", "Cloudinary", "Netlify", "Render"],
  },
  {
    title: "SIWESConnect",
    category: "Internship placement platform",
    icon: Briefcase,
    summary:
      "A web app connecting students looking for SIWES and internship placements with companies.",
    status: "Deployed",
    deployed: true,
    challenge:
      "Students need one place to find placements, and companies need a way to review applicants.",
    solution:
      "Built with Flask, with separate student and company areas for profiles, opportunities, applications, and accepting or rejecting applicants.",
    tech: ["Flask", "SQLAlchemy", "Flask-Login", "Jinja2"],
  },
  {
    title: "Classroom Booking System",
    category: "Web application",
    icon: CalendarCheck,
    summary: "A web app for booking classrooms.",
    status: "Deployed",
    deployed: true,
    challenge:
      "Bookings need user accounts and roles that are handled securely.",
    solution:
      "Built with Flask and SQLite, with login, registration, role-based dashboards and password-reset emails.",
    tech: ["Python", "Flask", "SQLite", "Flask-WTF", "Flask-Mail"],
  },
  {
    title: "Restaurant Finder",
    category: "Mobile app design",
    icon: Utensils,
    summary:
      "A mobile app design for discovering restaurants, with an AI assistant in the user flow.",
    status: "Design in progress",
    challenge:
      "People need a quick way to find a good restaurant nearby and get there.",
    solution:
      "Designing the user flow and low-fidelity screens in Figma, including search, categories, favourites and directions.",
    tech: ["Figma", "User flows", "Wireframing"],
  },
];

export default function Projects() {
  const [openIndex, setOpenIndex] = useState(null);

  return (
    <section className="projects-section" id="projects">
      <div className="projects-container">
        <div className="projects-heading">
          <span className="section-eyebrow">SELECTED WORK</span>

          <div className="projects-heading-content">
            <div>
              <h2>
                Things I've <span>built and designed.</span>
              </h2>
              <p>Open one to see the problem and my approach.</p>
            </div>

            <div className="projects-count">
              <strong>{String(projects.length).padStart(2, "0")}</strong>
              <span>PROJECTS</span>
            </div>
          </div>
        </div>

        <div className="projects-list">
          {projects.map((project, index) => {
            const open = openIndex === index;
            const Icon = project.icon;

            return (
              <article
                key={project.title}
                className={`project-item ${open ? "expanded" : ""}`}
              >
                <button
                  type="button"
                  className="project-main"
                  aria-expanded={open}
                  onClick={() => setOpenIndex(open ? null : index)}
                >
                  <span className="project-number">
                    {String(index + 1).padStart(2, "0")}
                  </span>

                  <span className="project-information">
                    <span className="project-category">{project.category}</span>
                    <h3>{project.title}</h3>
                    <span className="project-summary">{project.summary}</span>
                    <span
                      className="technology-list"
                      style={{ display: "flex", marginTop: 16 }}
                    >
                      {project.tech.map((item) => (
                        <span key={item}>{item}</span>
                      ))}
                    </span>
                    <span className="project-status" style={{ display: "flex" }}>
                      <span
                        className={`status-indicator ${project.deployed ? "deployed" : ""}`}
                      />
                      {project.status}
                    </span>
                  </span>

                  <span className="project-icon">
                    <Icon size={23} />
                  </span>

                  <span className={`project-expand ${open ? "active" : ""}`}>
                    {open ? <Minus size={16} /> : <Plus size={16} />}
                  </span>
                </button>

                <AnimatePresence initial={false}>
                  {open && (
                    <motion.div
                      className="project-expanded-content"
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.35 }}
                    >
                      <div className="project-expanded-inner">
                        <div className="project-details-grid">
                          <div className="project-detail">
                            <span className="detail-label">THE CHALLENGE</span>
                            <p>{project.challenge}</p>
                          </div>
                          <div className="project-detail">
                            <span className="detail-label">THE SOLUTION</span>
                            <p>{project.solution}</p>
                          </div>
                        </div>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </article>
            );
          })}
        </div>

        <div className="projects-bottom">
          <span>MORE ON MY GITHUB</span>
          <a href="https://github.com/ajadi234" target="_blank" rel="noreferrer">
            github.com/ajadi234 ↗
          </a>
        </div>
      </div>
    </section>
  );
}