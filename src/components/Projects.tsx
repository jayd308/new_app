import { motion } from "framer-motion";
import { ExternalLink, Github } from "lucide-react";

const projects = [
  {
    title: "E-Commerce Platform",
    description:
      "A full-stack e-commerce web app with product listings, cart functionality, user authentication, and payment integration. Built with React, Node.js, and MongoDB.",
    tags: ["React", "Node.js", "MongoDB", "Tailwind"],
    github: "https://github.com",
    demo: "#",
  },
  {
    title: "Task Management App",
    description:
      "A collaborative task management application featuring real-time updates, drag-and-drop, user roles, and project boards. RESTful API with JWT authentication.",
    tags: ["React", "Express", "PostgreSQL", "JWT"],
    github: "https://github.com",
    demo: "#",
  },
  {
    title: "Portfolio Website",
    description:
      "A modern developer portfolio with smooth animations, dark theme, contact form with backend integration, and an admin dashboard for managing messages.",
    tags: ["React", "TypeScript", "Tailwind", "Supabase"],
    github: "https://github.com",
    demo: "#",
  },
  {
    title: "Blog Platform",
    description:
      "A content management system with Markdown support, user authentication, commenting, categories, and a responsive reading experience.",
    tags: ["React", "Node.js", "MongoDB", "Markdown"],
    github: "https://github.com",
    demo: "#",
  },
];

const Projects = () => (
  <section id="projects" className="py-24">
    <div className="container mx-auto px-6">
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
        className="text-center mb-16"
      >
        <p className="text-primary text-sm font-medium tracking-widest uppercase mb-2">My Work</p>
        <h2 className="text-3xl md:text-4xl font-heading font-bold">Featured Projects</h2>
      </motion.div>

      <div className="grid md:grid-cols-2 gap-6">
        {projects.map((project, i) => (
          <motion.div
            key={project.title}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: i * 0.1, duration: 0.5 }}
            className="glass rounded-2xl p-6 group hover:border-primary/30 transition-all duration-300 hover:shadow-glow"
          >
            <h3 className="text-xl font-heading font-semibold mb-3 group-hover:text-primary transition-colors">
              {project.title}
            </h3>
            <p className="text-sm text-muted-foreground leading-relaxed mb-4">
              {project.description}
            </p>
            <div className="flex flex-wrap gap-2 mb-5">
              {project.tags.map((tag) => (
                <span
                  key={tag}
                  className="text-xs px-3 py-1 rounded-full bg-primary/10 text-primary font-medium"
                >
                  {tag}
                </span>
              ))}
            </div>
            <div className="flex gap-4">
              <a
                href={project.github}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 text-sm text-muted-foreground hover:text-primary transition-colors"
              >
                <Github size={16} /> Code
              </a>
              <a
                href={project.demo}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 text-sm text-muted-foreground hover:text-primary transition-colors"
              >
                <ExternalLink size={16} /> Live Demo
              </a>
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  </section>
);

export default Projects;
