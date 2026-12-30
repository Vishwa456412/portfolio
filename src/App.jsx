import { useEffect, useState } from 'react';
import './App.css';
import {
  FaHtml5,
  FaCss3Alt,
  FaJs,
  FaReact,
  FaNodeJs,
  FaGithub,
  FaLinkedinIn,
  FaEnvelope,
  FaPhoneAlt,
  FaArrowRight,
  FaMapMarkerAlt,
  FaExternalLinkAlt,
} from 'react-icons/fa';
import { SiExpress, SiMongodb } from 'react-icons/si';

const NAV_LINKS = [
  { label: 'Home', href: '#home' },
  { label: 'About', href: '#about' },
  { label: 'Skills', href: '#skills' },
  { label: 'Projects', href: '#projects' },
  { label: 'Education', href: '#education' },
  { label: 'Contact', href: '#contact' },
];

const SKILLS = [
  { name: 'HTML5', icon: FaHtml5, color: '#e34f26' },
  { name: 'CSS3', icon: FaCss3Alt, color: '#1572b6' },
  { name: 'JavaScript', icon: FaJs, color: '#f7df1e' },
  { name: 'React', icon: FaReact, color: '#61dafb' },
  { name: 'Node.js', icon: FaNodeJs, color: '#68a063' },
  { name: 'Express.js', icon: SiExpress, color: '#e8eef8' },
  { name: 'MongoDB', icon: SiMongodb, color: '#4db33d' },
];

const PROJECTS = [
  {
    title: 'Portfolio Website',
    description:
      'A personal portfolio built with React to showcase my work, skills, and background with a clean, responsive layout.',
    tags: ['React', 'CSS'],
  },
  {
    title: 'Web Application',
    description:
      'An interactive web application focused on practical functionality and a smooth user experience using vanilla JavaScript.',
    tags: ['JavaScript', 'HTML', 'CSS'],
  },
  {
    title: 'API Project',
    description:
      'A backend REST API project handling data and server-side logic, built with Node.js and Express.',
    tags: ['Node.js', 'Express'],
  },
 {
  title: 'College Management Portal',
  description:
    'A web-based college management system designed to manage students, faculty, departments, attendance, fees and examinations.',
  tags: ['React', 'Node.js', 'Express.js', 'MongoDB'],
  live: 'https://college-management-portal-tau.vercel.app/',
  source: 'https://github.com/Vishwa456412/college-management-portal',
  livePrimary: true,
},
  {
    title: 'College Management Portal',
    description:
      'A web-based college management system designed to manage students, faculty, departments, attendance, fees and examinations.',
    tags: ['React', 'Node.js', 'Express.js', 'MongoDB'],
    live: 'https://college-management-portal-tau.vercel.app/',
    livePrimary: true,
    source: 'https://github.com/Vishwa456412/college-management-portal',
  },
];

function App() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState('home');

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 20);

      const sections = NAV_LINKS.map((l) => l.href.slice(1));
      let current = 'home';
      for (const id of sections) {
        const el = document.getElementById(id);
        if (el) {
          const rect = el.getBoundingClientRect();
          if (rect.top <= 120 && rect.bottom >= 120) {
            current = id;
          }
        }
      }
      setActiveSection(current);
    };

    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    if (!menuOpen) return;
    const onResize = () => {
      if (window.innerWidth > 860) setMenuOpen(false);
    };
    window.addEventListener('resize', onResize);
    return () => window.removeEventListener('resize', onResize);
  }, [menuOpen]);

  const handleNavClick = (href) => {
    setMenuOpen(false);
    const el = document.querySelector(href);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <div className="app">
      {/* Navigation */}
      <header className={`site-header ${scrolled ? 'scrolled' : ''}`}>
        <nav className="nav container" aria-label="Primary navigation">
          <a
            className="brand"
            href="#home"
            onClick={(e) => {
              e.preventDefault();
              handleNavClick('#home');
            }}
          >
            <span className="brand-mark" aria-hidden="true">
              V
            </span>
            <span className="brand-name">Vishwa</span>
          </a>

          <button
            className={`menu-toggle ${menuOpen ? 'open' : ''}`}
            aria-label={menuOpen ? 'Close menu' : 'Open menu'}
            aria-expanded={menuOpen}
            aria-controls="nav-menu"
            onClick={() => setMenuOpen((v) => !v)}
          >
            <span />
            <span />
            <span />
          </button>

          <div className={`nav-menu ${menuOpen ? 'open' : ''}`} id="nav-menu">
            <ul className="nav-links">
              {NAV_LINKS.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    className={`nav-link ${activeSection === link.href.slice(1) ? 'active' : ''}`}
                    onClick={(e) => {
                      e.preventDefault();
                      handleNavClick(link.href);
                    }}
                  >
                    {link.label}
                  </a>
                </li>
              ))}
              <li>
                <a className="nav-link" href="/resume.html" target="_blank" rel="noopener noreferrer">
                  Resume
                </a>
              </li>
            </ul>
            <a
              className="nav-cta"
              href="#contact"
              onClick={(e) => {
                e.preventDefault();
                handleNavClick('#contact');
              }}
            >
              Let&apos;s talk
            </a>
          </div>
        </nav>
      </header>

      <main>
        {/* Hero */}
        <section id="home" className="hero" aria-label="Introduction">
          <div className="hero-inner container">
            <div className="hero-copy">
              <p className="hero-eyebrow">
                <span className="eyebrow-line" aria-hidden="true" />
                Full Stack Developer
              </p>
              <h1 className="hero-title">
                Hi, I&apos;m <span className="text-accent">Vishwa L</span>
              </h1>
              <p className="hero-lead">
                I build clean, responsive web experiences from front to back.
                I enjoy turning ideas into reliable products with modern
                technologies.
              </p>
              <div className="hero-actions">
                <a
                  className="btn btn-primary"
                  href="#projects"
                  onClick={(e) => {
                    e.preventDefault();
                    handleNavClick('#projects');
                  }}
                >
                  View my work
                  <FaArrowRight className="btn-icon" aria-hidden="true" />
                </a>
                <a
                  className="btn btn-outline"
                  href="#contact"
                  onClick={(e) => {
                    e.preventDefault();
                    handleNavClick('#contact');
                  }}
                >
                  Contact me
                </a>
                <a className="btn btn-outline" href="/resume.html" target="_blank" rel="noopener noreferrer">
                  View resume
                </a>
              </div>
              <div className="hero-socials">
                <a
                  className="social-link"
                  href="https://github.com/Vishwa456412"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="GitHub profile"
                >
                  <FaGithub />
                </a>
                <a
                  className="social-link"
                  href="https://www.linkedin.com/in/vishwa-l-259b3842a/"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="LinkedIn profile"
                >
                  <FaLinkedinIn />
                </a>
                <a
                  className="social-link"
                  href="mailto:vishwa242758@gmail.com"
                  aria-label="Send email"
                >
                  <FaEnvelope />
                </a>
              </div>
            </div>

            <div className="hero-visual">
              <div className="portrait-wrap">
                <div className="portrait-glow" aria-hidden="true" />
                <div className="portrait-frame">
                  <img
                    src="/profile.jpg"
                    alt="Portrait of Vishwa L"
                    className="portrait-img"
                    width="420"
                    height="520"
                    loading="eager"
                    decoding="async"
                  />
                </div>
                <div className="portrait-badge">
                  <span className="badge-dot" aria-hidden="true" />
                  <span>Open to opportunities</span>
                </div>
              </div>
            </div>
          </div>

          <a
            className="scroll-hint"
            href="#about"
            onClick={(e) => {
              e.preventDefault();
              handleNavClick('#about');
            }}
            aria-label="Scroll to about section"
          >
            <span className="scroll-hint-line" aria-hidden="true" />
            <span className="scroll-hint-text">Scroll</span>
          </a>
        </section>

        {/* About */}
        <section id="about" className="section about">
          <div className="container about-layout">
            <div className="about-visual">
              <div className="about-card">
                <div className="about-card-top">
                  <span className="about-card-icon" aria-hidden="true">
                    &lt;/&gt;
                  </span>
                  <p className="about-card-label">What I do</p>
                </div>
                <h3 className="about-card-title">
                  Building thoughtful web solutions.
                </h3>
                <p className="about-card-text">
                  From clean interfaces to solid backends, I care about the
                  details that make a product feel reliable and easy to use.
                </p>
                <div className="about-highlights">
                  <div className="highlight">
                    <span className="highlight-value">7+</span>
                    <span className="highlight-label">Technologies</span>
                  </div>
                  <div className="highlight">
                    <span className="highlight-value">3+</span>
                    <span className="highlight-label">Projects built</span>
                  </div>
                  <div className="highlight">
                    <span className="highlight-value">100%</span>
                    <span className="highlight-label">Dedication</span>
                  </div>
                </div>
              </div>
            </div>

            <div className="about-content">
              <p className="section-label">About me</p>
              <h2 className="section-title">
                A developer who loves to learn and build.
              </h2>
              <p className="about-text">
                Hello! I&apos;m Vishwa, a passionate Full Stack Developer
                interested in creating modern and responsive websites. I enjoy
                bringing ideas to life in the browser and building applications
                that are both useful and pleasant to use.
              </p>
              <p className="about-text">
                I&apos;m always exploring new technologies and sharpening my
                skills through hands-on projects. My goal is to grow as a
                developer while crafting work I can be proud of.
              </p>
              <div className="about-details">
                <div className="detail-item">
                  <span className="detail-label">Name</span>
                  <span className="detail-value">Vishwa L</span>
                </div>
                <div className="detail-item">
                  <span className="detail-label">Role</span>
                  <span className="detail-value">Full Stack Developer</span>
                </div>
                <div className="detail-item">
                  <span className="detail-label">Location</span>
                  <span className="detail-value">India</span>
                </div>
                <div className="detail-item">
                  <span className="detail-label">Email</span>
                  <a className="detail-value detail-link" href="mailto:vishwa242758@gmail.com">
                    vishwa242758@gmail.com
                  </a>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Skills */}
        <section id="skills" className="section skills">
          <div className="container">
            <div className="section-heading centered">
              <p className="section-label">My skills</p>
              <h2 className="section-title">Technologies I work with</h2>
              <p className="section-description">
                The tools and technologies I use to bring ideas to life, from
                the interface to the server.
              </p>
            </div>

            <div className="skills-grid">
              {SKILLS.map((skill) => {
                const Icon = skill.icon;
                return (
                  <div className="skill-card" key={skill.name}>
                    <div
                      className="skill-icon-wrap"
                      style={{ '--skill-color': skill.color }}
                    >
                      <Icon className="skill-icon" aria-hidden="true" />
                    </div>
                    <p className="skill-name">{skill.name}</p>
                  </div>
                );
              })}
            </div>
          </div>
        </section>

        {/* Projects */}
        <section id="projects" className="section projects">
          <div className="container">
            <div className="section-heading">
              <p className="section-label">My projects</p>
              <h2 className="section-title">Things I&apos;ve built</h2>
              <p className="section-description">
                A selection of projects that reflect my learning journey and
                passion for building on the web.
              </p>
            </div>

            <div className="projects-grid">
              {PROJECTS.map((project, index) => (
                <article className="project-card" key={project.title}>
                  <div className="project-top">
                    <span className="project-number">
                      {String(index + 1).padStart(2, '0')}
                    </span>
                    <div className="project-icon" aria-hidden="true">
                      <span />
                      <span />
                      <span />
                    </div>
                  </div>
                  <h3 className="project-title">{project.title}</h3>
                  <p className="project-description">{project.description}</p>
                  <div className="project-tags">
                    {project.tags.map((tag) => (
                      <span className="tag" key={tag}>
                        {tag}
                      </span>
                    ))}
                  </div>
                  {(project.live || project.source) && (
                    <div className="project-links">
                      {project.live && (
                        <a
                          className={`project-link ${project.livePrimary ? 'project-link-primary' : ''}`}
                          href={project.live}
                          target="_blank"
                          rel="noopener noreferrer"
                        >
                          Live Demo
                          <FaExternalLinkAlt aria-hidden="true" />
                        </a>
                      )}
                      {project.source && (
                        <a
                          className="project-link"
                          href={project.source}
                          target="_blank"
                          rel="noopener noreferrer"
                        >
                          <FaGithub aria-hidden="true" />
                          Source code
                        </a>
                      )}
                    </div>
                  )}
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* Education */}
        <section id="education" className="section education">
          <div className="container">
            <div className="section-heading centered">
              <p className="section-label">Education</p>
              <h2 className="section-title">My academic background</h2>
              <p className="section-description">
                The foundation that supports my journey into technology and
                development.
              </p>
            </div>

            <div className="education-card">
              <div className="education-marker" aria-hidden="true">
                <span className="education-dot" />
                <span className="education-line" />
              </div>
              <div className="education-body">
                <div className="education-meta">
                  <span className="education-year">2022 – 2025</span>
                  <span className="education-badge">Completed</span>
                </div>
                <h3 className="education-degree">
                  B.Com Computer Application
                </h3>
                <p className="education-school">
                  The American College Satellite Campus
                </p>
                <p className="education-note">
                  Built a strong foundation in commerce and computer
                  applications, which sparked my interest in software and web
                  development.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Contact */}
        <section id="contact" className="section contact">
          <div className="container contact-layout">
            <div className="contact-intro">
              <p className="section-label">Contact</p>
              <h2 className="section-title">Let&apos;s work together</h2>
              <p className="section-description">
                I&apos;m open to new opportunities, collaborations, and
                interesting projects. Feel free to reach out — I&apos;d love to
                hear from you.
              </p>
              <div className="contact-availability">
                <span className="availability-dot" aria-hidden="true" />
                <span>Available for new opportunities</span>
              </div>
            </div>

            <div className="contact-cards">
              <a className="contact-card" href="mailto:vishwa242758@gmail.com">
                <div className="contact-card-icon">
                  <FaEnvelope aria-hidden="true" />
                </div>
                <div className="contact-card-body">
                  <p className="contact-card-label">Email</p>
                  <p className="contact-card-value">vishwa242758@gmail.com</p>
                </div>
                <FaArrowRight className="contact-card-arrow" aria-hidden="true" />
              </a>

              <a className="contact-card" href="tel:+919344867437">
                <div className="contact-card-icon">
                  <FaPhoneAlt aria-hidden="true" />
                </div>
                <div className="contact-card-body">
                  <p className="contact-card-label">Phone</p>
                  <p className="contact-card-value">+91 93448 67437</p>
                </div>
                <FaArrowRight className="contact-card-arrow" aria-hidden="true" />
              </a>

              <a
                className="contact-card"
                href="https://www.linkedin.com/in/vishwa-l-259b3842a/"
                target="_blank"
                rel="noopener noreferrer"
              >
                <div className="contact-card-icon">
                  <FaLinkedinIn aria-hidden="true" />
                </div>
                <div className="contact-card-body">
                  <p className="contact-card-label">LinkedIn</p>
                  <p className="contact-card-value">Connect on LinkedIn</p>
                </div>
                <FaArrowRight className="contact-card-arrow" aria-hidden="true" />
              </a>

              <a
                className="contact-card"
                href="https://github.com/Vishwa456412"
                target="_blank"
                rel="noopener noreferrer"
              >
                <div className="contact-card-icon">
                  <FaGithub aria-hidden="true" />
                </div>
                <div className="contact-card-body">
                  <p className="contact-card-label">GitHub</p>
                  <p className="contact-card-value">See my repositories</p>
                </div>
                <FaArrowRight className="contact-card-arrow" aria-hidden="true" />
              </a>

              <div className="contact-card contact-card-static">
                <div className="contact-card-icon">
                  <FaMapMarkerAlt aria-hidden="true" />
                </div>
                <div className="contact-card-body">
                  <p className="contact-card-label">Location</p>
                  <p className="contact-card-value">India</p>
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>

      <footer className="site-footer">
        <div className="container footer-inner">
          <div className="footer-brand">
            <span className="brand-mark small" aria-hidden="true">
              V
            </span>
            <div>
              <p className="footer-name">Vishwa L</p>
              <p className="footer-tagline">Full Stack Developer</p>
            </div>
          </div>
          <p className="footer-copy">
            &copy; {new Date().getFullYear()} Vishwa L. Built with care.
          </p>
          <div className="footer-socials">
            <a
              className="social-link"
              href="https://github.com/Vishwa456412"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="GitHub"
            >
              <FaGithub />
            </a>
            <a
              className="social-link"
              href="https://www.linkedin.com/in/vishwa-l-259b3842a/"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LinkedIn"
            >
              <FaLinkedinIn />
            </a>
            <a
              className="social-link"
              href="mailto:vishwa242758@gmail.com"
              aria-label="Email"
            >
              <FaEnvelope />
            </a>
          </div>
        </div>
      </footer>
    </div>
  );
}

export default App;
