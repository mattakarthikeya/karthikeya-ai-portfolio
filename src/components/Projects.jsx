import { ExternalLink, Github } from "lucide-react";

const projects = [
  {
    title: "Real-Time Chat Application",
    description: "A project focused on real-time communication. Add the features, technologies and screenshots you implemented.",
    tech: ["Web Development", "JavaScript"],
    github: "https://github.com/mattakarthikeya/Real-Time-Chat_Application"
  },
  {
    title: "Heart Disease Prediction System",
    description: "A machine-learning project that uses a Support Vector Machine (SVM) to predict heart-disease risk from health data.",
    tech: ["Machine Learning", "Support Vector Machine", "Python"]
  },
  {
    title: "Text Summarization System",
    description: "A natural-language processing project that turns longer text into a concise summary of its key information.",
    tech: ["Natural Language Processing", "Text Summarization", "Python"]
  }
];

export default function Projects() {
  return (
    <section className="section container" id="projects">
      <p className="eyebrow">SOME THINGS I'VE WORKED ON</p>
      <h2>Featured <span>Projects</span></h2>
      <div className="projects-grid">
        {projects.map(project => (
          <article className="project-card" key={project.title}>
            <div className="project-top">
              <div className="project-icon">&lt;/&gt;</div>
              {project.github && <a href={project.github} target="_blank" rel="noreferrer" aria-label={`GitHub for ${project.title}`}><Github /></a>}
            </div>
            <h3>{project.title}</h3>
            <p>{project.description}</p>
            <div className="skill-tags">{project.tech.map(item => <span key={item}>{item}</span>)}</div>
            {project.github && <a className="project-link" href={project.github} target="_blank" rel="noreferrer">View Project <ExternalLink size={16} /></a>}
          </article>
        ))}
      </div>
    </section>
  );
}