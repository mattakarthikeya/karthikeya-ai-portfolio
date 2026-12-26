import { motion } from "framer-motion";
import { ArrowUpRight, Code2, Github, Linkedin, Mail } from "lucide-react";

export default function Hero() {
  return (
    <section className="hero container" id="home">
      <motion.div className="hero-content" initial={{ opacity: 0, x: -45 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.8 }}>
        <div className="availability"><span className="green-dot" /> OPEN TO OPPORTUNITIES</div>
        <p className="eyebrow">HELLO, I'M</p>
        <h1>Matta<br /><span>Karthikeya.</span></h1>
        <h2>Computer Science Student &amp; Aspiring Developer</h2>
        <p className="hero-description">
          I enjoy exploring technology, developing applications and turning ideas into useful digital solutions.
          I'm always learning, building and improving through hands-on projects.
        </p>
        <div className="hero-actions">
          <a href="#projects" className="primary-button">Explore My Work <ArrowUpRight size={18} /></a>
          <a href="#contact" className="secondary-button">Contact Me</a>
        </div>
        <div className="social-links">
          <a href="https://github.com/mattakarthikeya" target="_blank" rel="noreferrer" aria-label="GitHub"><Github /></a>
          <a href="https://www.linkedin.com/" target="_blank" rel="noreferrer" aria-label="LinkedIn"><Linkedin /></a>
          <a href="#contact" aria-label="Email"><Mail /></a>
        </div>
      </motion.div>

      <motion.div className="hero-visual" initial={{ opacity: 0, scale: 0.8 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 1 }}>
        <div className="hero-orbit orbit-one" />
        <div className="hero-orbit orbit-two" />
        <div className="profile-placeholder">
          <Code2 size={65} />
          <h3>MK</h3>
          <p>CREATIVE DEVELOPER</p>
        </div>
        <div className="floating-label">✦ Building the Future</div>
      </motion.div>
    </section>
  );
}