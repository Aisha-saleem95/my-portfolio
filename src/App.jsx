
import './App.css'

const projects = [
  {
    number: '01',
    name: 'CampusConnect',
    category: 'Full-Stack Web Application',
    description:
      'A fully deployed student community platform where students can connect, share posts, explore campus events and access learning resources.',
    tech: ['React', 'Node.js', 'Express.js', 'MongoDB'],
    status: 'Completed',
    className: 'campus',
    github: 'https://github.com/Aisha-saleem95/campusconnect',
    live: 'https://campusconnect-tau-ten.vercel.app'
  },
  {
    number: '02',
    name: 'SaaS Platform',
    category: 'SaaS Application',
    description:
      'A scalable software platform designed to deliver useful tools through a modern web interface.',
    tech: ['React', 'Node.js', 'MongoDB'],
    status: 'Coming Soon',
    className: 'saas'
  },
  {
    number: '03',
    name: 'ShopSphere',
    category: 'E-commerce Platform',
    description:
      'An online shopping experience with product discovery, shopping cart and user accounts.',
    tech: ['React', 'Node.js', 'MongoDB'],
    status: 'Coming Soon',
    className: 'shop'
  },
  {
    number: '04',
    name: 'DevConnect',
    category: 'Developer Community',
    description:
      'A community platform where developers can connect, share knowledge and collaborate.',
    tech: ['React', 'Node.js', 'MongoDB'],
    status: 'Coming Soon',
    className: 'dev'
  },
  {
    number: '05',
    name: 'NovelVerse',
    category: 'Android Application',
    description:
      'A digital reading platform for discovering novels and enjoying a personalized reading experience.',
    tech: ['React Native', 'Node.js', 'MongoDB'],
    status: 'Coming Soon',
    className: 'novel'
  }
]

const skills = [
  {
    number: '01',
    title: 'Frontend Development',
    description: 'React.js, JavaScript, HTML5, CSS3'
  },
  {
    number: '02',
    title: 'Backend Development',
    description: 'Node.js, Express.js, REST APIs'
  },
  {
    number: '03',
    title: 'Database Management',
    description: 'MongoDB, MongoDB Atlas'
  },
  {
    number: '04',
    title: 'Development Tools',
    description: 'Git, GitHub, VS Code'
  }
]

function App() {
  return (
    <div className="portfolio">

      {/* NAVBAR */}
      <nav className="navbar">
        <a href="#home" className="logo">
          AS<span>.</span>
        </a>

        <div className="nav-links">
          <a href="#home">Home</a>
          <a href="#about">About</a>
          <a href="#skills">Skills</a>
          <a href="#projects">Projects</a>
          <a href="#services">Services</a>
          <a href="#contact">Contact</a>
        </div>

        <a href="#contact" className="nav-button">
          Let's Talk <span>↗</span>
        </a>
      </nav>

      <main>

        {/* HERO SECTION */}
        <section className="hero section" id="home">
          <div className="hero-content">

            <div className="availability">
              <span className="status-dot"></span>
              FULL-STACK DEVELOPER
            </div>

            <p className="eyebrow">
              HELLO, I'M AISHA SALEEM
            </p>

            <h1>
              Building Digital
              <br />
              Experiences That
              <br />
              <span>Make An Impact.</span>
            </h1>

            <p className="hero-description">
              I'm Aisha Saleem, a Full-Stack Developer passionate
              about building modern, responsive and powerful
              web applications using modern technologies.
            </p>

            <div className="hero-buttons">
              <a href="#projects" className="primary-button">
                Explore My Work <span>↗</span>
              </a>

              <a href="#about" className="secondary-button">
                More About Me
              </a>
            </div>

            <div className="hero-stats">
              <div>
                <h3>01<span>+</span></h3>
                <p>Completed Project</p>
              </div>

              <div>
                <h3>04<span>+</span></h3>
                <p>Planned Projects</p>
              </div>

              <div>
                <h3>100<span>%</span></h3>
                <p>Passion to Build</p>
              </div>
            </div>

          </div>

          <div className="hero-visual">
            <div className="visual-circle circle-one"></div>
            <div className="visual-circle circle-two"></div>

            <div className="code-card">
              <div className="code-top">
                <div className="window-dots">
                  <i></i>
                  <i></i>
                  <i></i>
                </div>

                <span>developer.js</span>
              </div>

              <div className="code-content">
                <p>
                  <span className="purple">const</span> developer = {'{'}
                </p>

                <p className="indent">
                  name: <span className="green">'Aisha Saleem'</span>,
                </p>

                <p className="indent">
                  role: <span className="green">'Full-Stack Developer'</span>,
                </p>

                <p className="indent">
                  passion: <span className="green">'Creating'</span>,
                </p>

                <p className="indent">skills: [</p>

                <p className="indent2">
                  <span className="gold">'React'</span>,
                </p>

                <p className="indent2">
                  <span className="gold">'Node.js'</span>,
                </p>

                <p className="indent2">
                  <span className="gold">'MongoDB'</span>
                </p>

                <p className="indent">]</p>
                <p>{'}'}</p>
              </div>

              <div className="code-footer">
                <span className="gold">●</span>
                Always learning. Always building.
              </div>
            </div>

            <div className="floating-tag tag-one">
              Full-Stack Developer
            </div>

            <div className="floating-tag tag-two">
              Creative Thinker
            </div>
          </div>
        </section>

        {/* TECHNOLOGY STACK */}
        <div className="tech-strip">
          <span>MY TECHNOLOGY STACK</span>
          <div>HTML5</div>
          <div>CSS3</div>
          <div>JavaScript</div>
          <div>React.js</div>
          <div>Node.js</div>
          <div>Express.js</div>
          <div>MongoDB</div>
          <div>Git & GitHub</div>
        </div>

        {/* ABOUT SECTION */}
        <section className="section about-section" id="about">
          <div className="section-heading">
            <p className="eyebrow">GET TO KNOW ME</p>
            <h2>
              About <span>Me</span>
            </h2>
          </div>

          <div className="about-content">
            <div className="about-number">
              01 / ABOUT
            </div>

            <div>
              <h3>
                Turning ideas into meaningful digital experiences.
              </h3>

              <p>
                I'm Aisha Saleem, a Full-Stack Developer passionate
                about building modern, responsive and user-friendly
                web applications.
              </p>

              <p>
                I work with frontend and backend technologies,
                including React.js, JavaScript, Node.js, Express.js
                and MongoDB. I enjoy transforming ideas into
                functional digital products and solving real-world
                problems through technology.
              </p>

              <p>
                My focus is on writing clean code, creating
                thoughtful user experiences and continuously
                improving my development skills.
              </p>

              <a href="#contact" className="text-link">
                Let's work together ↗
              </a>
            </div>
          </div>
        </section>

        {/* SKILLS SECTION */}
        <section className="section skills-section" id="skills">
          <div className="section-heading">
            <p className="eyebrow">WHAT I WORK WITH</p>
            <h2>
              My <span>Skills</span>
            </h2>
          </div>

          <div className="skills-grid">
            {skills.map(skill => (
              <div className="skill-card" key={skill.number}>
                <span>{skill.number}</span>
                <h3>{skill.title}</h3>
                <p>{skill.description}</p>
                <div className="skill-line"></div>
              </div>
            ))}
          </div>
        </section>

        {/* PROJECTS SECTION */}
        <section className="section projects-section" id="projects">
          <div className="section-heading">
            <p className="eyebrow">SELECTED WORK</p>

            <h2>
              Featured <span>Projects</span>
            </h2>

            <p className="section-description">
              Explore my completed work and upcoming development projects.
            </p>
          </div>

          <div className="projects-grid">
            {projects.map(project => (
              <article className="project-card" key={project.number}>

                <div className={`project-preview ${project.className}`}>
                  <span className="project-number">
                    {project.number}
                  </span>

                  <div className="preview-symbol">
                    {project.name}
                  </div>

                  <span className="preview-label">
                    PROJECT PREVIEW
                  </span>
                </div>

                <div className="project-info">
                  <div className="project-meta">
                    <span>{project.category}</span>

                    <span
                      className={
                        project.status === 'Completed'
                          ? 'completed'
                          : 'upcoming'
                      }
                    >
                      {project.status}
                    </span>
                  </div>

                  <h3>{project.name}</h3>
                  <p>{project.description}</p>

                  <div className="project-tech">
                    {project.tech.map(item => (
                      <span key={item}>{item}</span>
                    ))}
                  </div>

                  <div className="project-actions">
                    {project.live && (
                      <a
                        className="project-link"
                        href={project.live}
                        target="_blank"
                        rel="noopener noreferrer"
                      >
                        Live Demo ↗
                      </a>
                    )}

                    {project.github && (
                      <a
                        className="project-link"
                        href={project.github}
                        target="_blank"
                        rel="noopener noreferrer"
                      >
                        GitHub Source ↗
                      </a>
                    )}
                  </div>
                </div>
              </article>
            ))}
          </div>
        </section>

        {/* SERVICES SECTION */}
        <section className="section services-section" id="services">
          <div className="section-heading">
            <p className="eyebrow">HOW I CAN HELP</p>

            <h2>
              My <span>Services</span>
            </h2>
          </div>

          <div className="services-grid">
            <div className="service-card">
              <span>01</span>
              <h3>Web Development</h3>
              <p>
                Modern, responsive and user-friendly websites
                built with modern frontend technologies.
              </p>
            </div>

            <div className="service-card">
              <span>02</span>
              <h3>Full-Stack Development</h3>
              <p>
                Complete web applications with frontend,
                backend, database and API integration.
              </p>
            </div>

            <div className="service-card">
              <span>03</span>
              <h3>Responsive Design</h3>
              <p>
                Responsive layouts designed to work smoothly
                across desktop, tablet and mobile devices.
              </p>
            </div>
          </div>
        </section>

        {/* CONTACT SECTION */}
        <section className="contact-section section" id="contact">
          <p className="eyebrow">HAVE A PROJECT IN MIND?</p>

          <h2>
            Let's Build Something <span>Great.</span>
          </h2>

          <p>
            Have an idea? Let's turn it into a digital experience.
            Feel free to connect with me.
          </p>

          <div className="hero-buttons">
            <a
              href="mailto:aishasaleem495@gmail.com"
              className="primary-button"
            >
              Email Me ↗
            </a>

            <a
              href="https://www.linkedin.com/in/aisha-saleem-2b8b12444/"
              target="_blank"
              rel="noreferrer"
              className="secondary-button"
            >
              LinkedIn ↗
            </a>

            <a
              href="https://github.com/Aisha-saleem95"
              target="_blank"
              rel="noreferrer"
              className="secondary-button"
            >
              GitHub ↗
            </a>
          </div>

          <p className="contact-email">
            Email: aishasaleem495@gmail.com
          </p>
        </section>
      </main>

      {/* FOOTER */}
      <footer className="footer">
        <a href="#home" className="logo">
          AS<span>.</span>
        </a>

        <p>
          Aisha Saleem | Full-Stack Developer
        </p>

        <p>
          Designed & Built with Passion.
        </p>

        <p>
          © {new Date().getFullYear()} All Rights Reserved.
        </p>
      </footer>
    </div>
  )
}

export default App
