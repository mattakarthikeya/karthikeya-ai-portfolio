import { Github, Linkedin, Mail } from "lucide-react";

export default function Contact() {
  return (
    <section className="section container contact-section" id="contact">
      <p className="eyebrow">LET'S CONNECT</p>
      <h2>Have an idea? <span>Let's Talk.</span></h2>
      <p>
        I'm interested in connecting with people, exploring opportunities and building something meaningful.
      </p>
      <a href="mailto:YOUR_EMAIL@example.com" className="primary-button"><Mail size={18} /> Send Me an Email</a>
      <div className="contact-socials">
        <a href="https://github.com/mattakarthikeya" target="_blank" rel="noreferrer" aria-label="GitHub"><Github /></a>
        <a href="https://www.linkedin.com/" target="_blank" rel="noreferrer" aria-label="LinkedIn"><Linkedin /></a>
      </div>
      <p className="content-note">Replace the placeholder email and LinkedIn URL with your real details.</p>
    </section>
  );
}