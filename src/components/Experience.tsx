import { motion } from "framer-motion";
import { GraduationCap, Award, Briefcase } from "lucide-react";

const timeline = [
  {
    icon: GraduationCap,
    title: "Level 5 — Computer Science",
    subtitle: "University Studies",
    date: "2023 — Present",
    description: "Pursuing a degree in Computer Science with a focus on software engineering, web development, and database management.",
  },
  {
    icon: Award,
    title: "Web Development Certification",
    subtitle: "Online Certification",
    date: "2023",
    description: "Completed an advanced full-stack web development certification covering React, Node.js, MongoDB, and modern deployment practices.",
  },
  {
    icon: Briefcase,
    title: "Freelance Web Developer",
    subtitle: "Self-Employed",
    date: "2022 — Present",
    description: "Building responsive websites and web applications for clients, focusing on clean code, modern UI/UX, and performance optimization.",
  },
  {
    icon: GraduationCap,
    title: "Secondary School — Science Track",
    subtitle: "High School Diploma",
    date: "2018 — 2022",
    description: "Graduated with strong performance in mathematics and computer studies. First introduction to programming and algorithmic thinking.",
  },
];

const Experience = () => (
  <section id="experience" className="py-24 bg-secondary/30">
    <div className="container mx-auto px-6">
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
        className="text-center mb-16"
      >
        <p className="text-primary text-sm font-medium tracking-widest uppercase mb-2">My Journey</p>
        <h2 className="text-3xl md:text-4xl font-heading font-bold">Education & Experience</h2>
      </motion.div>

      <div className="max-w-2xl mx-auto relative">
        {/* Vertical line */}
        <div className="absolute left-6 top-0 bottom-0 w-px bg-border" />

        <div className="space-y-10">
          {timeline.map((item, i) => (
            <motion.div
              key={item.title}
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.15, duration: 0.5 }}
              className="relative pl-16"
            >
              {/* Icon circle */}
              <div className="absolute left-0 top-1 w-12 h-12 rounded-full bg-primary/10 border border-primary/30 flex items-center justify-center">
                <item.icon size={20} className="text-primary" />
              </div>

              <div className="glass rounded-xl p-5">
                <span className="text-xs text-primary font-medium">{item.date}</span>
                <h3 className="font-heading font-semibold mt-1">{item.title}</h3>
                <p className="text-sm text-muted-foreground">{item.subtitle}</p>
                <p className="text-sm text-muted-foreground mt-2 leading-relaxed">
                  {item.description}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  </section>
);

export default Experience;
