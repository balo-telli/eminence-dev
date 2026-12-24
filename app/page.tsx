export default function Home() {
  return (
    <main>
      <nav className="nav-shell" aria-label="Main navigation">
        <a className="brand" href="#top" aria-label="Eminence Dev home">
          <span className="brand-mark">E</span>
          <span>Eminence</span>
        </a>
        <div className="nav-links">
          <a href="#work">Work</a>
          <a href="#about">About</a>
          <a href="#contact">Contact</a>
        </div>
        <a className="nav-cta" href="#contact">
          Let&apos;s talk
          <span aria-hidden="true">↗</span>
        </a>
      </nav>

      <section className="hero" id="top">
        <div className="hero-grid" aria-hidden="true" />
        <div className="hero-glow hero-glow-one" aria-hidden="true" />
        <div className="hero-glow hero-glow-two" aria-hidden="true" />

        <div className="hero-copy">
          <p className="eyebrow"><span /> Available for new projects</p>
          <h1>
            I build digital
            <br />
            <span>experiences</span> that
            <br />
            move people.
          </h1>
          <p className="hero-description">
            Software developer crafting fast, accessible, and memorable
            products for ambitious teams and brands.
          </p>
          <div className="hero-actions">
            <a className="primary-button" href="#work">
              View my work
              <span aria-hidden="true">↓</span>
            </a>
            <a className="text-button" href="#about">
              More about me
              <span aria-hidden="true">→</span>
            </a>
          </div>
        </div>

        <div className="hero-orbit" aria-hidden="true">
          <div className="orbit orbit-one" />
          <div className="orbit orbit-two" />
          <div className="code-window">
            <div className="window-bar">
              <span />
              <span />
              <span />
            </div>
            <div className="code-lines">
              <p><b>01</b><i>const</i> craft = <em>&quot;purpose&quot;</em>;</p>
              <p><b>02</b><i>const</i> pixels = <em>&quot;precision&quot;</em>;</p>
              <p><b>03</b></p>
              <p><b>04</b><i>function</i> build() &#123;</p>
              <p><b>05</b>&nbsp;&nbsp;<i>return</i> <em>&quot;impact&quot;</em>;</p>
              <p><b>06</b>&#125;</p>
            </div>
          </div>
          <div className="floating-pill pill-top">Clean code</div>
          <div className="floating-pill pill-bottom">Great UX</div>
        </div>
      </section>

      <section className="selected-work" id="work">
        <div className="section-heading">
          <div>
            <p className="section-kicker">Selected work</p>
            <h2>Featured projects</h2>
          </div>
          <a href="#contact">Explore all <span aria-hidden="true">↗</span></a>
        </div>

        <div className="project-grid">
          <article className="project-card project-card-large">
            <div className="project-visual visual-luminous">
              <div className="dashboard-shell">
                <aside>
                  <div className="mini-logo" />
                  <span className="mini-nav active" />
                  <span className="mini-nav" />
                  <span className="mini-nav" />
                </aside>
                <div className="dashboard-main">
                  <div className="dashboard-top">
                    <div><span /> <span /></div>
                    <div className="avatar" />
                  </div>
                  <div className="metric-row">
                    <div><small>Revenue</small><strong>$24.8k</strong></div>
                    <div><small>Users</small><strong>12.4k</strong></div>
                    <div><small>Growth</small><strong>+18%</strong></div>
                  </div>
                  <div className="chart">
                    <div className="chart-line" />
                    <div className="chart-fill" />
                  </div>
                </div>
              </div>
            </div>
            <div className="project-meta">
              <div>
                <p>Fintech / Dashboard</p>
                <h3>Luminous Analytics</h3>
              </div>
              <a href="#contact" aria-label="View Luminous Analytics">↗</a>
            </div>
          </article>

          <article className="project-card">
            <div className="project-visual visual-orbit">
              <div className="phone-shell">
                <div className="phone-notch" />
                <div className="phone-header"><span>9:41</span><span>•••</span></div>
                <div className="phone-title">Good morning</div>
                <div className="phone-ring"><span>72%</span></div>
                <div className="phone-stats"><i /><i /><i /></div>
              </div>
              <div className="phone-shadow" />
            </div>
            <div className="project-meta">
              <div>
                <p>Health / Mobile app</p>
                <h3>Orbit Wellness</h3>
              </div>
              <a href="#contact" aria-label="View Orbit Wellness">↗</a>
            </div>
          </article>
        </div>
      </section>

      <section className="about" id="about">
        <div className="about-label">
          <p className="section-kicker">About me</p>
        </div>
        <div className="about-copy">
          <h2>
            Turning complex problems into
            <span> simple, thoughtful solutions.</span>
          </h2>
          <div className="about-details">
            <p>
              I&apos;m a software developer who cares about the details—the tiny
              interactions, the clean architecture, and the feeling a product
              leaves behind.
            </p>
            <div className="skill-list" aria-label="Skills">
              <span>TypeScript</span>
              <span>React</span>
              <span>Next.js</span>
              <span>Node.js</span>
              <span>Product Design</span>
            </div>
          </div>
        </div>
      </section>

      <section className="contact" id="contact">
        <div className="contact-glow" aria-hidden="true" />
        <p className="section-kicker">Have a project in mind?</p>
        <h2>Let&apos;s build something<br /><span>remarkable together.</span></h2>
        <a className="primary-button" href="mailto:hello@eminencedev.com">
          Start a conversation
          <span aria-hidden="true">↗</span>
        </a>
      </section>

      <footer>
        <a className="brand" href="#top">
          <span className="brand-mark">E</span>
          <span>Eminence</span>
        </a>
        <p>© 2026 Eminence Dev</p>
        <div className="footer-links">
          <a href="https://github.com/" target="_blank" rel="noreferrer">GitHub</a>
          <a href="https://linkedin.com/" target="_blank" rel="noreferrer">LinkedIn</a>
          <a href="mailto:hello@eminencedev.com">Email</a>
        </div>
      </footer>
    </main>
  );
}
