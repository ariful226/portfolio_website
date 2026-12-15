// Main introduction section
function Hero() {
  return (
    <section id="home" className="hero section-container">

      <div className="hero-content">

        <p className="hero-greeting">HELLO, WELCOME TO MY PORTFOLIO</p>

        <h1>
          Hi, I'm <span>Ariful</span>
        </h1>

        <h2>A Computer Science Student</h2>

        <p className="hero-description">
          I am passionate about programming, web development
          and learning new technologies. I enjoy building
          projects and improving my technical skills.
        </p>

        <div className="hero-buttons">
          <a href="#projects" className="btn primary-btn">
            View My Projects
          </a>

          <a href="#contact" className="btn secondary-btn">
            Contact Me
          </a>
        </div>

        <div className="hero-skills">
          <span>C</span>
          <span>C++</span>
          <span>HTML</span>
          <span>CSS</span>
          <span>Python</span>
        </div>

      </div>

      <div className="hero-visual">
        <div className="profile-card">
          <div className="profile-circle">
            <img src="/profile.jpeg" alt="Ariful" />
          </div>
          <h3>Ariful</h3>
          <p>Computer Science Student</p>
          <div className="profile-line"></div>
          <p className="profile-location">📍 Sylhet, Bangladesh</p>
        </div>
      </div>

    </section>
  );
}

export default Hero;