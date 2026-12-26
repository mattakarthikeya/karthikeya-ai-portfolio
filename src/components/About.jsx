export default function About() {
  return (
    <section className="section container" id="about">
      <p className="eyebrow">GET TO KNOW ME</p>
      <h2>About <span>Me</span></h2>
      <div className="about-grid">
        <article className="about-card">
          <h3>My Journey</h3>
          <p>
            I'm Matta Karthikeya, a Computer Science and Engineering student at Aditya University.
            I enjoy learning software development, exploring new technologies and working on practical projects.
          </p>
        </article>
        <article className="about-card">
          <h3>My Interests</h3>
          <p>
            Software development, artificial intelligence, problem solving, teamwork and building
            useful digital products.
          </p>
        </article>
      </div>
    </section>
  );
}