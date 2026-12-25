
import { useState } from "react";
import "./App.css";

function App() {
  const [menuOpen, setMenuOpen] = useState(false);

  const closeMenu = () => setMenuOpen(false);

  return (
    <div className="app">
      {/* NAVBAR */}
      <nav className="navbar">
        <a href="#home" className="logo" onClick={closeMenu}>
          KING<span>PRAYZ</span>.
        </a>

        <button
          className="menu-toggle"
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label="Toggle navigation"
        >
          {menuOpen ? "✕" : "☰"}
        </button>

        <div className={`nav-links ${menuOpen ? "active" : ""}`}>
          <a href="#home" onClick={closeMenu}>Home</a>
          <a href="#about" onClick={closeMenu}>About</a>
          <a href="#services" onClick={closeMenu}>Services</a>
          <a href="#expertise" onClick={closeMenu}>Expertise</a>
          <a href="#process" onClick={closeMenu}>How I Work</a>
          <a href="#contact" onClick={closeMenu}>Contact</a>
        </div>
      </nav>

      {/* HERO */}
      <section className="hero" id="home">
        <div className="hero-content">
          <span className="eyebrow">
            WEB3 PROJECT MANAGER & WEBSITE DEVELOPER
          </span>

          <h1>
            Turning Ideas Into
            <span> Digital Reality.</span>
          </h1>

          <p>
            I focus on Web3 project management, coordinating digital
            initiatives and building modern web experiences that
            connect ideas with execution.
          </p>

          <div className="hero-buttons">
            <a href="#contact" className="btn primary-btn">
              Let's Connect
            </a>

            <a href="#about" className="btn secondary-btn">
              Discover More
            </a>
          </div>

          <div className="social-links">
            <a href="https://x.com/kingprayz15"
              target="_blank" rel="noreferrer">X</a>

            <a href="https://t.me/kingprayz1"
              target="_blank" rel="noreferrer">Telegram</a>
          </div>
        </div>

        <div className="hero-visual">
          <div className="orbit orbit-one"></div>
          <div className="orbit orbit-two"></div>

          <div className="hero-sphere">
            <span>KP</span>
          </div>

          <div className="floating-card card-one">
            Web3 Project Management
          </div>

          <div className="floating-card card-two">
            Website Development
          </div>
        </div>
      </section>

      {/* ABOUT */}
      <section className="about section" id="about">
        <div className="about-content">
          <span className="eyebrow">ABOUT KING PRAYZ</span>

          <h2>
            Building With
            <span> Purpose.</span>
          </h2>

          <p>
            KING PRAYZ is focused on the intersection of technology,
            coordination and digital innovation.
          </p>

          <p>
            My primary interest is Web3 Project Management:
            understanding project goals, organising workflows,
            coordinating activities and supporting effective execution.
          </p>

          <p>
            I also explore website development to bring digital
            ideas to life through modern web experiences.
          </p>
        </div>

        <div className="about-box">
          <div className="about-box-glow"></div>
          <span className="about-symbol">KP.</span>
          <h3>Think. Plan. Execute.</h3>
          <p>Technology meets organised execution.</p>
        </div>
      </section>

      {/* SERVICES */}
      <section className="services section" id="services">
        <div className="section-heading">
          <span className="eyebrow">WHAT I DO</span>
          <h2>Areas of <span>Focus</span></h2>
          <p>
            Exploring digital opportunities through management,
            technology and strategic execution.
          </p>
        </div>

        <div className="services-grid">
          <div className="service-card featured">
            <span className="service-number">01</span>
            <h3>Web3 Project Management</h3>
            <p>
              Project coordination, workflow organisation,
              task tracking and communication within Web3 projects.
            </p>
          </div>

          <div className="service-card">
            <span className="service-number">02</span>
            <h3>Website Development</h3>
            <p>
              Building responsive and modern websites
              with attention to usability and design.
            </p>
          </div>

          <div className="service-card">
            <span className="service-number">03</span>
            <h3>Digital Strategy</h3>
            <p>
              Exploring digital solutions, organising ideas
              and helping projects establish clear direction.
            </p>
          </div>
        </div>
      </section>

      {/* EXPERTISE */}
      <section className="expertise section" id="expertise">
        <div className="section-heading">
          <span className="eyebrow">MY EXPERTISE</span>
          <h2>Skills & <span>Interests</span></h2>
        </div>

        <div className="skills-grid">
          {[
            "Web3 Project Management",
            "Project Coordination",
            "Workflow Organisation",
            "Communication",
            "HTML",
            "CSS",
            "JavaScript",
            "React",
            "Responsive Design",
            "Web3 Fundamentals",
          ].map((skill, index) => (
            <div className="skill-item" key={index}>
              <span>✦</span> {skill}
            </div>
          ))}
        </div>
      </section>

      {/* HOW I WORK */}
      <section className="process section" id="process">
        <div className="section-heading">
          <span className="eyebrow">MY APPROACH</span>
          <h2>How I <span>Work</span></h2>
          <p>
            Turning ideas into organised projects and meaningful
            digital experiences.
          </p>
        </div>

        <div className="process-grid">
          <div className="process-card">
            <span>01</span>
            <h3>Understand</h3>
            <p>
              Understand the project's vision, goals,
              audience and requirements.
            </p>
          </div>

          <div className="process-card">
            <span>02</span>
            <h3>Plan</h3>
            <p>
              Organise priorities, define milestones
              and establish a clear direction.
            </p>
          </div>

          <div className="process-card">
            <span>03</span>
            <h3>Coordinate</h3>
            <p>
              Keep tasks, communication and
              project activities organised.
            </p>
          </div>

          <div className="process-card">
            <span>04</span>
            <h3>Deliver</h3>
            <p>
              Focus on execution, progress tracking
              and achieving project goals.
            </p>
          </div>
        </div>
      </section>

      {/* CONTACT */}
      <section className="contact section" id="contact">
        <div className="contact-content">
          <span className="eyebrow">LET'S CONNECT</span>

          <h2>
            Have an Idea?
            <span> Let's Talk.</span>
          </h2>

          <p>
            Interested in Web3, project management or website
            development? Let's connect and explore possibilities.
          </p>

          <div className="contact-links">
            <a
              href="https://x.com/kingprayz15"
              target="_blank"
              rel="noreferrer"
            >
              Connect on X ↗
            </a>

            <a
              href="https://t.me/kingprayz1"
              target="_blank"
              rel="noreferrer"
            >
              Message on Telegram ↗
            </a>
          </div>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="footer">
        <a href="#home" className="logo">
          KING<span>PRAYZ</span>.
        </a>

        <p>Building ideas. Organising execution. Exploring possibilities.</p>

        <div className="footer-socials">
          <a href="https://x.com/kingprayz15"
            target="_blank" rel="noreferrer">X</a>

          <a href="https://t.me/kingprayz1"
            target="_blank" rel="noreferrer">Telegram</a>
        </div>

        <p className="copyright">
          © {new Date().getFullYear()} KING PRAYZ. All rights reserved.
        </p>
      </footer>
    </div>
  );
}

export default App;
