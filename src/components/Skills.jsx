import { Code2, Database, Globe, Terminal } from "lucide-react";

const categories = [
  { title: "Programming", icon: Terminal, skills: ["C", "Java", "Python"] },
  { title: "Frontend", icon: Globe, skills: ["HTML", "CSS", "JavaScript", "React"] },
  { title: "Backend", icon: Code2, skills: ["Spring Boot", "REST APIs"] },
  { title: "Database & Tools", icon: Database, skills: ["MySQL", "Oracle SQL", "Git", "GitHub"] }
];

export default function Skills() {
  return (
    <section className="section container" id="skills">
      <p className="eyebrow">MY TECHNICAL TOOLKIT</p>
      <h2>Skills &amp; <span>Technologies</span></h2>
      <div className="skills-grid">
        {categories.map(({ title, icon: Icon, skills }) => (
          <article className="skill-category" key={title}>
            <div className="skill-heading"><Icon /><h3>{title}</h3></div>
            <div className="skill-tags">
              {skills.map(skill => <span key={skill}>{skill}</span>)}
            </div>
          </article>
        ))}
      </div>
      <p className="content-note">Edit this list to reflect the technologies you can confidently discuss.</p>
    </section>
  );
}