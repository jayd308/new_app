import { motion } from "framer-motion";
import { ArrowDown, ExternalLink } from "lucide-react";
import profileImg from "@/assets/profile.jpg";
import useTypingEffect from "@/hooks/useTypingEffect";

const Hero = () => {
  const typedText = useTypingEffect([
    "Full-Stack Developer",
    "React Enthusiast",
    "Node.js Developer",
    "Problem Solver",
    "MERN-Stack Developer",
    "Mobile Application Developer"
  ]);

  return (
    <section id="home" className="min-h-screen flex items-center relative overflow-hidden pt-20">
      {/* Background glow */}
      <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-primary/5 rounded-full blur-3xl" />
      <div className="absolute bottom-1/4 right-1/4 w-72 h-72 bg-primary/10 rounded-full blur-3xl" />

      <div className="container mx-auto px-6 grid md:grid-cols-2 gap-12 items-center relative z-10">
        <motion.div
          initial={{ opacity: 0, x: -40 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.7 }}
        >
          <p className="text-primary font-medium mb-2 text-sm tracking-widest uppercase">
            Welcome to my portfolio
          </p>
          <h1 className="text-4xl md:text-6xl font-heading font-bold leading-tight mb-4">
            Hi, I'm{" "}
            <span className="text-gradient">
              NSHIMIYIMANA
            </span>
            <br />
            Jean Damour
          </h1>
          <div className="h-8 mb-6">
            <span className="text-xl md:text-2xl text-muted-foreground">
              {typedText}
            </span>
            <span className="border-r-2 border-primary ml-1 animate-typing-cursor">&nbsp;</span>
          </div>
          <p className="text-muted-foreground mb-8 max-w-md leading-relaxed">
            A passionate Level 5 Computer Science student aspiring to build elegant, 
            scalable web applications that make a difference.
          </p>
          <div className="flex gap-4 flex-wrap">
            <a
              href="#projects"
              className="inline-flex items-center gap-2 px-6 py-3 rounded-lg bg-gradient-primary text-primary-foreground font-semibold hover:opacity-90 transition-opacity shadow-glow"
            >
              View Projects <ExternalLink size={16} />
            </a>
            <a
              href="#contact"
              className="inline-flex items-center gap-2 px-6 py-3 rounded-lg border border-primary/30 text-primary font-semibold hover:bg-primary/10 transition-colors"
            >
              Contact Me
            </a>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.7, delay: 0.2 }}
          className="flex justify-center"
        >
          <div className="relative">
            <div className="w-64 h-64 md:w-80 md:h-80 rounded-full overflow-hidden border-4 border-primary/30 animate-pulse-glow">
              <img
                src={profileImg}
                alt="NSHIMIYIMANA Jean Damour"
                className="w-full h-full object-cover"
              />
            </div>
            <div className="absolute -bottom-4 -right-4 glass rounded-xl px-4 py-2 shadow-card">
              <p className="text-xs text-muted-foreground">Level 5 Student</p>
              <p className="text-sm font-semibold text-primary">CS Major</p>
            </div>
          </div>
        </motion.div>
      </div>

      <a
        href="#about"
        className="absolute bottom-8 left-1/2 -translate-x-1/2 text-muted-foreground hover:text-primary transition-colors animate-bounce"
      >
        <ArrowDown size={24} />
      </a>
    </section>
  );
};

export default Hero;
