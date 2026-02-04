import './Hero.css'

function Hero() {
  return (
    <section id="hero" className="hero">
      <div className="hero-content">
        <h1 className="hero-title">
          Hi, I'm <span className="highlight">Nayofu</span>
        </h1>
        <p className="hero-subtitle">
          Full Stack Developer | React Enthusiast | Open Source Contributor
        </p>
        <p className="hero-description">
          Building modern web applications with cutting-edge technologies like React, TypeScript, and Vite.
        </p>
        <div className="hero-buttons">
          <button 
            className="primary-button"
            onClick={() => document.getElementById('projects')?.scrollIntoView({ behavior: 'smooth' })}
          >
            View Projects
          </button>
          <button 
            className="secondary-button"
            onClick={() => document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' })}
          >
            Get In Touch
          </button>
        </div>
      </div>
      <div className="hero-animation">
        <div className="floating-card">
          <span>⚛️ React</span>
        </div>
        <div className="floating-card delay-1">
          <span>⚡ Vite</span>
        </div>
        <div className="floating-card delay-2">
          <span>🦕 Deno</span>
        </div>
      </div>
    </section>
  )
}

export default Hero