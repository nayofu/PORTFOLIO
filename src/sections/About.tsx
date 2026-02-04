import './About.css'

function About() {
  return (
    <section id="about" className="about">
      <h2 className="section-title">About Me</h2>
      <div className="about-content">
        <div className="about-text">
          <p>
            I'm a passionate full-stack developer with a love for creating beautiful, 
            functional web applications. With expertise in modern JavaScript frameworks 
            and a keen eye for design, I bring ideas to life through code.
          </p>
          <p>
            My journey in web development started with a curiosity about how things work 
            on the internet. Today, I specialize in building responsive, user-friendly 
            applications using React, TypeScript, and other cutting-edge technologies.
          </p>
          <p>
            When I'm not coding, you can find me exploring new technologies, contributing 
            to open source projects, or sharing knowledge with the developer community.
          </p>
        </div>
        <div className="about-stats">
          <div className="stat-card">
            <div className="stat-number">3+</div>
            <div className="stat-label">Years Experience</div>
          </div>
          <div className="stat-card">
            <div className="stat-number">20+</div>
            <div className="stat-label">Projects Completed</div>
          </div>
          <div className="stat-card">
            <div className="stat-number">10+</div>
            <div className="stat-label">Technologies</div>
          </div>
        </div>
      </div>
    </section>
  )
}

export default About