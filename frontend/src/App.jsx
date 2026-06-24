import "./App.css";

function App() {
  return (
    <div className="portfolio">
      {/* Hero Section */}
      <section className="hero">
        <div className="hero-content">
          <h1>Deebesh S</h1>
          <h2>EEE Student | Full Stack Developer</h2>
          <p>
            Passionate about building scalable web applications using React,
            Node.js, Express, MongoDB, Java, and Python.
          </p>

          <div className="hero-buttons">
            <a href="#projects" className="btn">
              View Projects
            </a>
            <a href="#contact" className="btn btn-outline">
              Contact Me
            </a>
          </div>
        </div>
      </section>

      {/* About */}
      <section className="section" id="about">
        <h2>About Me</h2>
        <p>
          I am a 3rd Year Electrical and Electronics Engineering student at
          Kongu Engineering College with a CGPA of 10.0. I aspire to become a
          software engineer and enjoy developing modern web applications using
          the MERN stack.
        </p>
      </section>

      {/* Skills */}
      <section className="section" id="skills">
        <h2>Skills</h2>

        <div className="skills-grid">
          <div className="skill-card">Java</div>
          <div className="skill-card">Python</div>
          <div className="skill-card">JavaScript</div>
          <div className="skill-card">React</div>
          <div className="skill-card">Node.js</div>
          <div className="skill-card">Express.js</div>
          <div className="skill-card">MongoDB</div>
          <div className="skill-card">HTML</div>
          <div className="skill-card">CSS</div>
          <div className="skill-card">Git & GitHub</div>
        </div>
      </section>

      {/* Projects */}
      <section className="section" id="projects">
        <h2>Projects</h2>

        <div className="project-card">
          <h3>Attendance Management System</h3>
          <p>
            Developed a MERN stack application to manage student attendance,
            track records, and generate reports efficiently.
          </p>
        </div>

        <div className="project-card">
          <h3>Personal Portfolio Website</h3>
          <p>
            Built a responsive portfolio website using React to showcase skills,
            projects, and achievements.
          </p>
        </div>
      </section>

      {/* Education */}
      <section className="section" id="education">
        <h2>Education</h2>

        <div className="education-card">
          <h3>Kongu Engineering College</h3>
          <p>B.E. Electrical and Electronics Engineering</p>
          <p>CGPA: 10.0</p>
          <p>2024 - 2028</p>
        </div>
      </section>

      {/* Contact */}
      <section className="section" id="contact">
        <h2>Contact</h2>

        <p>Email: deebeshs.24eee@kongu.edu</p>
        <p>Location: Tamil Nadu, India</p>

        <div className="social-links">
          <a href="#">GitHub</a>
          <a href="#">LinkedIn</a>
          <a href="#">LeetCode</a>
        </div>
      </section>
    </div>
  );
}

export default App;