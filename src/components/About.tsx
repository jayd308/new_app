import { motion } from "framer-motion";
import { GraduationCap, Target, Code2, Sparkles } from "lucide-react";

const highlights = [
  { icon: GraduationCap, label: "Level 5 Student", desc: "Computer Science" },
  { icon: Code2, label: "Full-Stack", desc: "React & Node.js" },
  { icon: Target, label: "Goal-Oriented", desc: "Clean Architecture" },
  { icon: Sparkles, label: "Passionate", desc: "Problem Solving" },
];

const About = () => (
  <section id="about" className="py-24">
    <div className="container mx-auto px-6">
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
        className="text-center mb-16"
      >
        <p className="text-primary text-sm font-medium tracking-widest uppercase mb-2">Get to Know Me</p>
        <h2 className="text-3xl md:text-4xl font-heading font-bold">About Me</h2>
      </motion.div>

      <div className="grid md:grid-cols-2 gap-12 items-center">
        <motion.div
          initial={{ opacity: 0, x: -30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <p className="text-muted-foreground leading-relaxed mb-6">
            I'm <span className="text-foreground font-semibold">NSHIMIYIMANA Jean Damour</span>, 
            a dedicated Level 5 Computer Science student with a deep passion for web development. 
            I specialize in building modern, responsive web applications using cutting-edge technologies 
            like React, Node.js, and MongoDB.
          </p>
          <p className="text-muted-foreground leading-relaxed mb-6">
            My journey in software development began with a curiosity about how digital products work, 
            and it has evolved into a strong commitment to creating clean, efficient, and user-friendly solutions.
          </p>
          <p className="text-muted-foreground leading-relaxed">
            <span className="text-foreground font-semibold">Career Objective:</span> To secure a position 
            as a Full-Stack Developer where I can leverage my skills in modern web technologies to build 
            impactful applications while continuously growing as a professional.
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, x: 30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="grid grid-cols-2 gap-4"
        >
          {highlights.map((item, i) => (
            <motion.div
              key={item.label}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1, duration: 0.4 }}
              className="glass rounded-xl p-5 text-center hover:border-primary/30 transition-colors group"
            >
              <item.icon className="mx-auto mb-3 text-primary group-hover:scale-110 transition-transform" size={28} />
              <p className="font-heading font-semibold text-sm">{item.label}</p>
              <p className="text-xs text-muted-foreground mt-1">{item.desc}</p>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </div>
  </section>
);

export default About;
