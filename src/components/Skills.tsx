import { motion } from "framer-motion";

interface Skill {
  name: string;
  level: number;
  category: string;
}

const skills: Skill[] = [
  { name: "React", level: 85, category: "Frontend" },
  { name: "JavaScript", level: 90, category: "Frontend" },
  { name: "TypeScript", level: 75, category: "Frontend" },
  { name: "Tailwind CSS", level: 90, category: "Frontend" },
  { name: "HTML/CSS", level: 95, category: "Frontend" },
  { name: "Node.js", level: 80, category: "Backend" },
  { name: "Express.js", level: 80, category: "Backend" },
  { name: "MongoDB", level: 85, category: "Backend" },
    { name: "MYSQL", level: 78, category: "Backend" },
  { name: "REST APIs", level: 85, category: "Backend" },
  { name: "Python", level: 70, category: "Backend" },
  { name: "Git & GitHub", level: 85, category: "Tools" },
  { name: "VS Code", level: 90, category: "Tools" },
  { name: "Postman", level: 80, category: "Tools" },
  { name: "Figma", level: 65, category: "Tools" },
];

const categories = ["Frontend", "Backend", "Tools"];

const Skills = () => (
  <section id="skills" className="py-24 bg-secondary/30">
    <div className="container mx-auto px-6">
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
        className="text-center mb-16"
      >
        <p className="text-primary text-sm font-medium tracking-widest uppercase mb-2">What I Know</p>
        <h2 className="text-3xl md:text-4xl font-heading font-bold">Skills & Technologies</h2>
      </motion.div>

      <div className="grid md:grid-cols-3 gap-8">
        {categories.map((cat, ci) => (
          <motion.div
            key={cat}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: ci * 0.15, duration: 0.5 }}
            className="glass rounded-2xl p-6"
          >
            <h3 className="text-lg font-heading font-semibold mb-6 text-primary">{cat}</h3>
            <div className="space-y-5">
              {skills
                .filter((s) => s.category === cat)
                .map((skill, i) => (
                  <div key={skill.name}>
                    <div className="flex justify-between mb-1.5">
                      <span className="text-sm font-medium">{skill.name}</span>
                      <span className="text-xs text-muted-foreground">{skill.level}%</span>
                    </div>
                    <div className="h-2 rounded-full bg-secondary overflow-hidden">
                      <motion.div
                        initial={{ width: 0 }}
                        whileInView={{ width: `${skill.level}%` }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.8, delay: i * 0.1 }}
                        className="h-full rounded-full bg-gradient-primary"
                      />
                    </div>
                  </div>
                ))}
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  </section>
);

export default Skills;
