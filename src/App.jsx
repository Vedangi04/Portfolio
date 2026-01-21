import React, { useEffect, useState } from "react";
import "./Neo.css";
const PROFILE_PIC = "/me.jpg";

// --- ASSETS & DATA ---
const skills = ["PYTHON", "DATA ANALYSIS", "TABLEAU", "POWER BI", "R", "SQL", "EXCEL", "AWS CLOUD", "MACHINE LEARNING", "STATISTICAL ANALYSIS"];

const experience = [
{ 
    id: 1, 
    year: "2025", 
    role: "Graduate Researcher", 
    company: "New York University", 
    desc: "• Research Strategy: Contributing to NYU’s VIP program to enhance student experiences and outcomes. • Data Analytics: Driving data collection to generate actionable insights on academic pathways. • Operations: Managing documentation and curriculum evaluation to ensure strategic alignment." 
  },
{ 
    id: 2, 
    year: "2025", 
    role: "Graduate Product Strategy Consultant", 
    company: "Saint Raphael Counseling", 
    desc: "• Product Roadmap: Designed a 3-phase strategy to scale the L.I.F.T. curriculum across 35 schools. • Business Modeling: Created a self-funding sustainable model and standardized LMS for resource delivery. • Strategic Analytics: Developed a custom 'Curriculum Success Index' (CSI) to synthesize data into executive-level insights." 
  },
  { 
    id: 3, 
    year: "2025", 
    role: "Operations Director", 
    company: "IISE - NYU Chapter", 
    desc: "• Process Optimization: Streamlining workflows and optimizing resource allocation to ensure smooth execution of initiatives. • Strategic Leadership: Leveraging data-driven insights to support decision-making and enhance operational efficiency. • Cross-Functional Coordination: Leading team efforts to drive the committee’s success and performance." 
  },
  { 
    id: 4, 
    year: "2024", 
    role: "Campus Ambassador", 
    company: "You.com (AI Startup)", 
    desc: "• Growth Strategy: Driving adoption of AI tools at NYU through high-impact engagement strategies and faculty partnerships. • Performance Analytics: Using data to measure campaign ROI, refine marketing initiatives, and improve user acquisition. • Product Feedback Loop: Acting as a strategic liaison to provide user insights that directly influence product innovation and usability." 
  },
  { 
    id: 5, 
    year: "2023", 
    role: "Business Analyst Intern", 
    company: "Desai Constructions", 
    desc: "• Data Modeling: Led SQL & Excel extraction efforts and built Power BI dashboards, boosting resource efficiency by 15%. • Advanced Analytics: Leveraged Python to analyze ROI drivers, identifying critical inefficiencies in project execution. • Business Impact: Linked performance metrics to reward structures, driving a 10% increase in ROI and optimizing cost planning." 
  },
  { 
    id: 6, 
    year: "2023", 
    role: "Sports Secretary", 
    company: "DY Patil University", 
    desc: "• Event Operations: Managed the end-to-end execution of university-wide sporting events, ensuring operational efficiency and seamless delivery. • Team Leadership: Orchestrated a student committee to foster a culture of cooperation and competitive spirit. • Engagement Strategy: Developed and executed initiatives that significantly boosted student participation and revitalized the campus sports culture." 
  },
]


const projects = [
  { id: 1, title: "Real-Time Energy Analytics & Optimization Platform", cat: "ML / Python", img: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?q=80&w=800&auto=format&fit=crop" },
  { id: 2, title: "Cloud-Native Emergency Response System (AWS & Google Maps API)", cat: "AWS / Cloud", img: "https://images.unsplash.com/photo-1451187580459-43490279c0fa?q=80&w=800&auto=format&fit=crop" },
  { id: 3, title: "End-to-End ML Recommendation Pipeline & Web Application", cat: "AI Product", img: "https://images.unsplash.com/photo-1518770660439-4636190af475?q=80&w=800&auto=format&fit=crop" },
];


// --- COMPONENTS ---
const Navbar = () => {
  const scrollTo = (id) => document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
  return (
    <nav className="navbar">
      <div className="nav-links">
        <button onClick={() => scrollTo('about')}>About</button>
        <button onClick={() => scrollTo('work')}>Projects</button>
        <button onClick={() => scrollTo('experience')}>Journey</button>
        <button className="contact-btn" onClick={() => scrollTo('contact')}>Contact</button>
      </div>
    </nav>
  );
};

const Marquee = () => (
  <div className="marquee-wrapper">
    <div className="marquee-track">
      {[...skills, ...skills, ...skills, ...skills].map((item, i) => (
        <span key={i} className="marquee-item">{item} <span className="dot">•</span></span>
      ))}
    </div>
  </div>
);

// --- MAIN APP ---
function App() {
  <h2 className="section-title reveal">THE PROFILE</h2>
  // --- SCROLL REVEAL OBSERVER ---
  useEffect(() => {
    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('active'); // Add the class when visible
        }
      });
    }, { threshold: 0.1 }); // Trigger when 10% of the item is visible

    const hiddenElements = document.querySelectorAll('.reveal');
    hiddenElements.forEach((el) => observer.observe(el));

    // Cleanup
    return () => hiddenElements.forEach((el) => observer.unobserve(el));
  }, []);
  
  // Mouse Move Handler for Spotlight Effect
  const handleMouseMove = (e) => {
    const cards = document.getElementsByClassName("spotlight-card");
    for (const card of cards) {
      const rect = card.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;
      card.style.setProperty("--mouse-x", `${x}px`);
      card.style.setProperty("--mouse-y", `${y}px`);
    }
  };

  useEffect(() => {
    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('active');
        }
      });
    }, { threshold: 0.1 });

    const hiddenElements = document.querySelectorAll('.reveal');
    hiddenElements.forEach((el) => observer.observe(el));
  }, []);

  // Scroll Progress Logic
  const [scrollWidth, setScrollWidth] = useState(0);

  const handleScroll = () => {
    // Request Animation Frame syncs updates with your monitor's refresh rate (60fps)
    requestAnimationFrame(() => {
      const height = document.documentElement.scrollHeight - document.documentElement.clientHeight;
      const scrollTop = document.documentElement.scrollTop;
      const transition = (scrollTop / height) * 100;
      setScrollWidth(transition);
    });
  };

  useEffect(() => {
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <div className="app" onMouseMove={handleMouseMove}>
      <div className="noise-overlay"></div>
      <div 
  className="scroll-progress" 
  style={{ 
    // We use scaleX instead of width for GPU smoothness
    transform: `scaleX(${scrollWidth / 100})`,
    transformOrigin: 'left', // Grow from left to right
    position: 'fixed',
    top: 0,
    left: 0,
    width: '100%', // Takes up full width, but scales down
    height: '4px',
    background: 'linear-gradient(90deg, #00f260, #0575e6)',
    zIndex: 9999,
    willChange: 'transform' // Tells browser to optimize this layer
  }} 
/>
      <Navbar />
      
      {/* HERO SECTION */}
      <section className="section hero">
        <div className="aurora-bg"></div>
        <div className="container">
          <div className="hero-grid-layout">
            <div className="hero-left">
              <div className="hero-text reveal">
                <h1 className="hero-line">TECH <span className="hollow">NATIVE.</span></h1>
                <h1 className="hero-line">BUSINESS <span className="hollow">FLUENT.</span></h1>
                <h1 className="hero-line gradient-text">STRATEGIST.</h1>
              </div>
              <div className="hero-sub reveal">
                <p>
                  Translating technical complexity into clear business advantage. Leveraging Cloud Systems and Data Analytics to build product strategies that actually scale.
                </p>
                <div className="hero-actions">
                  <a href="/Vedangi_Resume.pdf" target="_blank" rel="noopener noreferrer" className="btn-primary"> View Resume</a>
                  <a href="#work" className="btn-outline">View Work</a>
                </div>
              </div>
            </div>
            
            {/* --- RIGHT SIDE: THE "DIGITAL ID" CARD --- */}
            {/* A clean, sensible visual that acts as a resume snapshot */}
            <div className="hero-right reveal">
               <div className="profile-spec-card spotlight-card">
                 <div className="spotlight-overlay"></div>
                 
                 {/* Card Header */}
                 <div className="spec-header">
                    <div className="spec-avatar">
                        <img src={PROFILE_PIC} alt="Profile" />
                    </div>
                    <div className="spec-title">
                        <h3>VEDANGI SAWANT</h3>
                        <span className="role-badge">DATA ENTHUSIAST</span>
                    </div>
                 </div>

                 <hr className="spec-divider" />

                 {/* Core Competencies Grid */}
                 <div className="spec-body">
                    <div className="spec-row">
                        <span className="spec-label">CORE TECH</span>
                        <div className="spec-tags">
                            <span className="tag cyan">Python</span>
                            <span className="tag cyan">SQL</span>
                            <span className="tag cyan">Excel</span>
                            <span className="tag cyan">Power BI</span>
                            <span className="tag cyan">Tableau</span>
                            <span className="tag cyan">R</span>
                        </div>
                    </div>
                    <div className="spec-row">
                        <span className="spec-label">STRATEGY</span>
                        <div className="spec-tags">
                            <span className="tag pink">Data Visualization</span>
                            <span className="tag pink">Analytics</span>
                            <span className="tag pink">Process Optimization</span>
                            <span className="tag pink">Data Storytelling</span>
                        </div>
                    </div>
                    <div className="spec-row">
                        <span className="spec-label">LOCATION</span>
                        <span className="spec-text">New York, NY (Open to Relocate)</span>
                    </div>
                    <div className="spec-row">
                        <span className="spec-label">EDUCATION</span>
                        <span className="spec-text">MS Management of Technology @ NYU</span>
                    </div>
                 </div>

                 {/* Card Footer */}
                 <div className="spec-footer">
                    <div className="status-dot pulsing"></div>
                    <span>OPEN TO WORK • 2026</span>
                 </div>
               </div>
            </div>

          </div>
        </div>
      </section>

      <section className="section-marquee">
        <Marquee />
      </section>

      {/* ABOUT (Bento Grid) */}
      <section id="about" className="section about">
        <div className="container">
          <h2 className="section-title reveal">WHO AM I?</h2>
          <div className="bento-grid">
            <div className="bento-box bio reveal spotlight-card">
  <div className="spotlight-overlay"></div>
  <h3>The Bridge</h3>
  <p>I approach business with an engineer’s precision and a strategist’s foresight. I view data not just as numbers, but as the blueprint for organizational growth.</p>
  <p style={{ marginTop: '1rem' }}>
    My methodology is simple: <b>cut through the noise to find the signal.</b> I leverage advanced analytics to transform ambiguous datasets into clear, actionable intelligence, empowering stakeholders to make decisions that are not just faster, but smarter.
  </p>
</div>
<div className="bento-box bio reveal">...</div>
<div className="bento-box photo reveal delay-1">...</div>
<div className="bento-box stats reveal delay-2">...</div>
            
            <div className="bento-box photo reveal">
              <img src={PROFILE_PIC} alt="\me.jpg" />
              <div className="photo-glow"></div>
            </div>
            
            <div className="bento-box stats reveal spotlight-card">
              <div className="spotlight-overlay"></div>
              <h4>Strategy & Code</h4>
              <span>Builder</span>
            </div>
            <div className="bento-box hobbies reveal spotlight-card">
              <div className="spotlight-overlay"></div>
              <h4>Interests</h4>
              <div className="tags">
                <span>📖 Reading</span>
                <span>🧠 Innovation</span>
                <span>🏃🏻‍♀️ Sports</span>
                <span>🥘 Cooking</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* WORK */}
      <section id="work" className="section work">
        <div className="container">
          <h2 className="section-title reveal">Projects</h2>
          <div className="work-grid">
            {projects.map((p) => (
            
              <div key={p.id} className="work-card reveal">
                <div className="work-img">
                  <img src={p.img} alt={p.title} />
                  <div className="work-overlay">
                    <a href="https://github.com/Vedangi04" target="_blank" rel="noreferrer">VIEW PROJECT ↗</a>
                  </div>
                </div>
                <div className="work-info">
                  <span className="cat">{p.cat}</span>
                  <h3>{p.title}</h3>
                </div>
              </div>
            ))}
            {projects.map((project) => (
  <div key={project.id} className="work-card reveal"> 
    {/* ... content ... */}
  </div>
))}
          </div>
        </div>
      </section>

      {/* EXPERIENCE (CIRCUIT STREAM) */}
      <section id="experience" className="section experience">
        <div className="container">
          <h2 className="section-title reveal">CAREER LOG</h2>
          
          <div className="stream-container">
            <div className="stream-line"></div>
            {experience.map((exp) => (
              <div key={exp.id} className="stream-item reveal">
                <div className="stream-marker">
                  <div className="stream-dot"></div>
                  <div className="stream-connector"></div>
                </div>
                <div className="stream-content spotlight-card">
                  <div className="spotlight-overlay"></div>
                  <div className="stream-header-row">
                    <div>
                        <h3>{exp.role}</h3>
                        <h4>{exp.company}</h4>
                    </div>
                    <span className="stream-year-badge">{exp.year}</span>
                  </div>
                  <div className="exp-description">
  {exp.desc.split('•').map((point, index) => (point.trim() && (<p key={index} style={{ marginBottom: '8px', fontSize: '0.95em' }}>• {point.trim()}
 </p>
    )
  ))}
</div>
                </div>
                {experience.map((exp) => (
  <div key={exp.id} className="exp-item reveal">
     {/* ... content ... */}
  </div>
))}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FOOTER GRID */}
      <section id="contact" className="section contact">
        <div className="container">
          <h2 className="section-title reveal">WHAT'S NEXT?</h2>
          <div className="footer-grid reveal">
            
            <div className="footer-box text-box spotlight-card">
              <div className="spotlight-overlay"></div>
              <h3>Let's build something meaningful.</h3>
              <p>Ready to bridge the gap between technical execution and business vision. I am open to full-time roles.</p>
            </div>

            <a href="mailto:vedangisawant04@gmail.com" className="footer-box action-box">
              <div className="action-bg"></div>
              <span>DROP AN EMAIL</span>
              <h3>vedangisawant04 @gmail.com ↗</h3>
            </a>

            <div className="footer-box social-box spotlight-card">
              <div className="spotlight-overlay"></div>
              <h4>Connect</h4>
              <div className="social-links-vertical">
                <a href="https://www.linkedin.com/in/vedangi-sawant-979a96272/" target="_blank" rel="noreferrer">LinkedIn</a>
                <a href="https://github.com/Vedangi04" target="_blank" rel="noreferrer">GitHub</a>
                <a href="https://x.com/VedangiSawant04" target="_blank" rel="noreferrer">X / Twitter</a>
              </div>
            </div>


             <div className="footer-box meta-box spotlight-card">
              <div className="spotlight-overlay"></div>
              <span>BASED IN NYC</span>
              <span className="copy">© 2026 VEDANGI SAWANT</span>
            </div>

          </div>
        </div>
      </section>
    </div>
  );
}

export default App;