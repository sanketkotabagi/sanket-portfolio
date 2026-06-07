import "./App.css";

import profile from "./assets/sanket_image.jpeg";
import loginImg from "./assets/study-login.png";
import chatImg from "./assets/study-chat.png";
import quizImg from "./assets/study-quiz.png";
import summaryImg from "./assets/study-summary.png";

import {
  FaGithub,
  FaLinkedin,
  FaDownload,
  FaEnvelope,
  FaMobileAlt,
} from "react-icons/fa";

function App() {
  return (
    <div className="portfolio">

      {/* NAVBAR */}
      <nav className="navbar">
        <h2>Sanket Kotabagi</h2>

        <div className="nav-links">
          <a href="#about">About</a>
          <a href="#skills">Skills</a>
          <a href="#projects">Projects</a>
          <a href="#contact">Contact</a>
        </div>
      </nav>

      {/* HERO */}
      <section className="hero">

        <img
          src={profile}
          alt="Sanket"
          className="profile-image"
        />

        <h1>Sanket Kotabagi</h1>

        <h3>AI & Machine Learning Engineer</h3>

        <p>
          Building AI-powered applications using
          Machine Learning, Generative AI,
          LangChain, RAG Pipelines and
          Full-Stack Development.
        </p>

        <div className="hero-buttons">

  <a
    href="https://drive.google.com/file/d/1U3q4qNHp46egESgkQL_L-ieulUo5QguJ/view?usp=sharing"
    target="_blank"
    rel="noopener noreferrer"
    className="btn"
  >
    <FaDownload /> Resume
  </a>

  <a
    href="https://github.com/sanketkotabagi"
    target="_blank"
    rel="noreferrer"
    className="btn"
  >
    <FaGithub /> GitHub
  </a>

  <a
    href="https://www.linkedin.com/in/sanket-kotabagi-739918277"
    target="_blank"
    rel="noreferrer"
    className="btn"
  >
    <FaLinkedin /> LinkedIn
  </a>

</div>
      </section>

      {/* STATS */}

      <section className="stats">

        <div className="stat-card">
          <h2>3+</h2>
          <p>Projects</p>
        </div>

        <div className="stat-card">
          <h2>15 Weeks</h2>
          <p>Internship</p>
        </div>

        <div className="stat-card">
          <h2>10+</h2>
          <p>Technologies</p>
        </div>

        <div className="stat-card">
          <h2>7.76</h2>
          <p>CGPA</p>
        </div>

      </section>

      {/* ABOUT */}

      <section id="about" className="section">

        <h2>About Me</h2>

        <p>
          Passionate AI & Machine Learning Engineer
          with hands-on experience in developing
          intelligent systems, RAG applications,
          Generative AI solutions and full-stack
          web applications.
        </p>

      </section>

      {/* SKILLS */}

      <section id="skills" className="section">

        <h2>Technical Skills</h2>

        <div className="skills">

          <span>Python</span>
          <span>Machine Learning</span>
          <span>Deep Learning</span>
          <span>LangChain</span>
          <span>RAG</span>
          <span>FastAPI</span>
          <span>React.js</span>
          <span>ChromaDB</span>
          <span>TensorFlow</span>
          <span>PyTorch</span>
          <span>SQL</span>
          <span>GitHub</span>

        </div>

      </section>

      {/* PROJECTS */}

      <section id="projects" className="section">

        <h2>Featured Projects</h2>

        <div className="project-card">

          <h3>AI Study Companion</h3>

          <p>
            AI-powered learning assistant that
            supports PDF-based question answering,
            summary generation and quiz creation
            using Retrieval-Augmented Generation.
          </p>

          <div className="gallery">

            <img src={loginImg} alt="" />
            <img src={chatImg} alt="" />
            <img src={quizImg} alt="" />
            <img src={summaryImg} alt="" />

          </div>

          <a
            href="https://github.com/sanketkotabagi/AI-Study-Companion"
            target="_blank"
            rel="noreferrer"
            className="btn"
          >
            View Project
          </a>

        </div>

      </section>

      {/* CONTACT */}

      <section id="contact" className="section">

        <h2>Contact</h2>

        <p>
          <FaEnvelope /> kotabagisanket@gmail.com
        </p>

        <p>
          <FaMobileAlt /> +91-6363769227
        </p>

      </section>

    </div>
  );
}

export default App;