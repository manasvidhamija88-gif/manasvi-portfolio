import React from "react";
import "./About.css";
import Dashboard from "./Dashboard";

const About = () => {
  return (
    <section className="about" id="about">
      <div className="about-container">

        {/* Left Side */}
        <div className="about-left">
          <Dashboard />
        </div>

        {/* Right Side */}
        <div className="about-right">

          <span className="about-tag">ABOUT ME</span>

          <h2 className="about-title">
            Building Digital Experiences That
            <span> Make an Impact.</span>
          </h2>

          <p className="about-description">
            I'm <strong>Manasvi Dhamija</strong>, a B.Tech Computer Science
            Engineering student passionate about building modern,
            responsive and user-friendly web applications. I enjoy solving
            real-world problems through clean code and creative design.
          </p>

          <p className="about-description">
            Currently focused on <strong>Full Stack Development</strong> and
            <strong> Artificial Intelligence</strong>, while continuously
            learning new technologies to build impactful digital products.
          </p>

         <div className="quick-facts">

  <div className="fact-card">
    <div className="fact-icon">🎓</div>
    <div>
      <h4>Education</h4>
      <p>B.Tech Computer Science Engineering</p>
    </div>
  </div>

  <div className="fact-card">
    <div className="fact-icon">💻</div>
    <div>
      <h4>Specialization</h4>
      <p>Full Stack Development</p>
    </div>
  </div>

  <div className="fact-card">
    <div className="fact-icon">🚀</div>
    <div>
      <h4>Projects Built</h4>
      <p>15+ Personal & Academic Projects</p>
    </div>
  </div>

  <div className="fact-card">
    <div className="fact-icon">🤖</div>
    <div>
      <h4>Currently Learning</h4>
      <p>AI • Machine Learning • System Design</p>
    </div>
  </div>

</div>

          <div className="about-buttons">

            <a
              href="/resume.pdf"
              className="primary-btn"
              target="_blank"
              rel="noopener noreferrer"
            >
              Download Resume
            </a>

            <a href="#projects" className="secondary-btn">
              View Projects
            </a>

          </div>

        </div>

      </div>
    </section>
  );
};

export default About;