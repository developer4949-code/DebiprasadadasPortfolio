import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowDownRight, ArrowUpRight, BrainCircuit, Check, ChevronRight, Code2, Compass, Database, FileText, Github, Layers3, Linkedin, Mail, MapPin, Menu, Network, Phone, Radio, Server, Sparkles, Terminal, Trophy, X, Zap } from 'lucide-react';
import profileImage from './B123048_profile.png';
import logo from './logo-p.png';
import SkillIcon from './components/SkillIcon';

const resumeUrl = 'https://drive.google.com/file/d/1nQzdzzTPedAhdAlc9-904MtEFX5g6pUe/view?usp=sharing';
const navItems = [{ label: 'Signal', id: 'hero' }, { label: 'Story', id: 'story' }, { label: 'Builds', id: 'projects' }, { label: 'Toolkit', id: 'skills' }, { label: 'Contact', id: 'contact' }] as const;
const projects = const projects = [
  {
    title: 'Mnemosyne',
    type: 'AI memory infrastructure',
    description: 'A persistent memory layer for LLMs that turns forgetful conversations into context-rich collaboration.',
    tech: ['Python', 'FastAPI', 'Qdrant', 'Redis'],
    githubUrl: 'https://github.com/developer4949-code/mnemosyne',
    signal: 'Gives assistants a hippocampus.'
  },
  {
    title: 'RepoMind',
    type: 'AI-powered codebase intelligence',
    description: 'A retrieval-augmented codebase assistant that answers repository questions using hybrid BM25 and vector search, with source-grounded responses and citations.',
    tech: ['Python', 'RAG', 'LangChain', 'ChromaDB', 'BM25', 'Streamlit', 'Groq'],
    githubUrl: 'https://github.com/developer4949-code/Repomind',
    signal: 'Makes every codebase explain itself.'
  },
  {
  title: 'LearnScreen',
  type: 'AI-powered screening & RAG assessment',
  description: 'An AI-assisted screening platform combining rule-based assessment with retrieval-augmented generation to produce grounded reports for early ADHD and Dyslexia risk indicators.',
  tech: ['Python', 'Streamlit', 'FAISS', 'Sentence-Transformers', 'Groq', 'RAG'],
  githubUrl: 'https://github.com/developer4949-code/LearnScreen',
  signal: 'Turns assessment data into meaningful insights.'
},
  {
    title: 'Zerify',
    type: 'Privacy-preserving identity verification',
    description: 'A secure KYC platform built with FastAPI and AWS infrastructure, featuring JWT authentication, role-based access control, and privacy-focused identity verification.',
    tech: ['Next.js', 'FastAPI', 'AWS EC2', 'AWS ECS', 'CloudFront', 'Firebase'],
    githubUrl: 'https://github.com/developer4949-code/Zerify',
    signal: 'Makes digital trust more private.'
  },
  {
    title: 'Torrent',
    type: 'Distributed execution engine',
    description: 'An event-driven job platform for massive workloads, designed around resilient microservices and real-time fleet tracking.',
    tech: ['Spring Boot', 'Kafka', 'gRPC', 'PostgreSQL'],
    githubUrl: 'https://github.com/developer4949-code/Torrent',
    signal: 'Makes heavy work feel weightless.'
  },
  {
    title: 'Fill It',
    type: 'Logistics coordination',
    description: 'A real-time tanker ride-matching backend that connects geolocation logic, lifecycle management and people.',
    tech: ['Java', 'Spring Boot', 'Firebase', 'Docker'],
    githubUrl: 'https://github.com/developer4949-code/FILL-IT-App',
    signal: 'Moves the right thing to the right place.'
  },
  {
    title: 'ISMS',
    type: 'Institution operating system',
    description: 'A role-aware academic platform with 50+ APIs, document workflows and computer-vision assisted administration.',
    tech: ['Java 21', 'Spring Boot', 'Firebase', 'OpenCV'],
    githubUrl: 'https://github.com/developer4949-code/ISMS-Fullstack',
    signal: 'Replaces admin friction with flow.'
  },
  {
    title: 'SuchnaSangam',
    type: 'Civic technology',
    description: 'A grievance and district-alert platform built to make public communication visible, accountable and faster.',
    tech: ['Java', 'Cloud APIs', 'Docker', 'Firebase'],
    githubUrl: 'https://github.com/developer4949-code/Suchna-Sangam-Fullstack',
    signal: 'Makes a citizen’s voice travel.'
  },
]; as const;
const skillGroups = [
  { title: 'Interfaces', icon: Code2, items: ['React.js', 'JavaScript (ES6+)', 'HTML5', 'CSS3', 'Material UI'] },
  { title: 'Systems', icon: Server, items: ['Java', 'Spring Boot', 'RESTful APIs', 'JWT', 'MVC Architecture'] },
  { title: 'AI, cloud & data', icon: Database, items: ['LLM', 'AI', 'Machine Learning', 'RAG', 'Generative AI', 'AWS', 'Firebase', 'MySQL', 'MongoDB', 'Docker', 'Kafka', 'GitHub Actions'] },
] as const;
const certifications = [['AWS Cloud Practitioner Essentials', 'AWS Skill Builder', 'DEC 2025'], ['AWS Cloud Quest: Cloud Practitioner', 'AWS Training & Certification', 'DEC 2025'], ['Spring Boot REST API Development', 'Spring Academy', '2024'], ['Complete Android Oreo Developer Course', 'Udemy', '2023']] as const;
const fadeUp = { hidden: { opacity: 0, y: 24 }, visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: 'easeOut' } } };
const reveal = { hidden: { opacity: 0 }, visible: { opacity: 1, transition: { staggerChildren: 0.08 } } };

function SectionHeading({ label, title, copy }: { label: string; title: string; copy?: string }) {
  return <motion.div initial="hidden" whileInView="visible" viewport={{ once: true, margin: '-80px' }} variants={fadeUp} className="section-heading"><span className="eyebrow"><span className="eyebrow-dot" />{label}</span><h2>{title}</h2>{copy && <p>{copy}</p>}</motion.div>;
}

function App() {
  const [activeSection, setActiveSection] = useState('hero');
  const [mobileOpen, setMobileOpen] = useState(false);
  const [view, setView] = useState<'systems' | 'human'>('systems');
  const [selectedProject, setSelectedProject] = useState(0);
  useEffect(() => { const onScroll = () => { const position = window.scrollY + window.innerHeight * 0.35; for (const item of navItems) { const element = document.getElementById(item.id); if (element && position >= element.offsetTop && position < element.offsetTop + element.offsetHeight) setActiveSection(item.id); } }; onScroll(); window.addEventListener('scroll', onScroll, { passive: true }); return () => window.removeEventListener('scroll', onScroll); }, []);
  const go = (id: string) => { document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' }); setMobileOpen(false); };

  return <div className="portfolio-shell"><div className="noise" /><div className="ambient ambient-one" /><div className="ambient ambient-two" />
    <nav className="nav-bar"><button className="brand" onClick={() => go('hero')} aria-label="Back to top"><span className="brand-mark"><img src={logo} alt="Debi Prasad Das mark" /></span><span><b>DEBI PRASAD</b><small>BUILDING USEFUL WORLDS</small></span></button><div className="desktop-nav">{navItems.slice(1).map(item => <button key={item.id} onClick={() => go(item.id)} className={activeSection === item.id ? 'active' : ''}>{item.label}</button>)}<a href={resumeUrl} target="_blank" rel="noreferrer" className="nav-resume"><FileText size={15} /> Resume</a></div><button className="mobile-trigger" onClick={() => setMobileOpen(!mobileOpen)} aria-label="Toggle menu">{mobileOpen ? <X /> : <Menu />}</button><AnimatePresence>{mobileOpen && <motion.div className="mobile-nav" initial={{ opacity: 0, y: -10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -10 }}>{navItems.slice(1).map(item => <button key={item.id} onClick={() => go(item.id)}>{item.label}</button>)}<a href={resumeUrl} target="_blank" rel="noreferrer">View resume <ArrowUpRight size={16} /></a></motion.div>}</AnimatePresence></nav>

    <main>
      <section id="hero" className="hero-section page-wrap"><div className="hero-copy"><motion.div initial="hidden" animate="visible" variants={reveal}><motion.div variants={fadeUp} className="status-line"><span className="live-dot" /> AVAILABLE FOR MEANINGFUL BUILDS <span className="status-line-separator">/</span> BHUBANESWAR, INDIA</motion.div><motion.h1 variants={fadeUp}>I design the <em>invisible</em><br /><span>systems behind</span> better ideas.</motion.h1><motion.p variants={fadeUp} className="hero-intro">I’m Debi Prasad Das — a full-stack engineer who turns complex problems into calm, dependable products. I care about the architecture users never see and the moments they never have to think about.</motion.p><motion.div variants={fadeUp} className="hero-actions"><button onClick={() => go('projects')} className="button button-primary">Explore the builds <ArrowDownRight size={18} /></button><button onClick={() => go('contact')} className="button button-quiet">Start a conversation <ArrowUpRight size={17} /></button></motion.div><motion.div variants={fadeUp} className="hero-proof"><div><strong>8.7</strong><span>CGPA / curious by default</span></div><div><strong>06</strong><span>systems shipped in public</span></div><div><strong>∞</strong><span>questions still worth asking</span></div></motion.div></motion.div></div>
        <motion.div initial={{ opacity: 0, scale: 0.88 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 0.9, delay: 0.2 }} className="signal-visual" aria-label="Interactive engineering fingerprint"><div className="visual-label"><Radio size={14} /> LIVE ENGINEERING FINGERPRINT <span>01—04</span></div><div className="orbit orbit-outer" /><div className="orbit orbit-middle" /><div className="orbit orbit-inner" /><div className="signal-core"><img src={profileImage} alt="Debi Prasad Das" /><div className="core-caption"><span>DEBI PRASAD DAS</span><small>FULL-STACK / CLOUD / SYSTEMS</small></div></div><motion.div className="orbit-node node-ai" animate={{ rotate: 360 }} transition={{ duration: 22, repeat: Infinity, ease: 'linear' }}><BrainCircuit size={18} /><span>AI MEMORY</span></motion.div><motion.div className="orbit-node node-cloud" animate={{ rotate: -360 }} transition={{ duration: 30, repeat: Infinity, ease: 'linear' }}><Network size={18} /><span>DISTRIBUTED</span></motion.div><motion.div className="orbit-node node-human" animate={{ rotate: 360 }} transition={{ duration: 26, repeat: Infinity, ease: 'linear' }}><Compass size={18} /><span>HUMAN FIRST</span></motion.div><div className="visual-footer"><span>CURSOR: FOLLOW THE SIGNAL</span><span className="line" /><span>SCROLL TO DECODE</span></div></motion.div>
      </section>

      <section id="story" className="story-section page-wrap"><div className="story-intro"><SectionHeading label="The point of view" title="Technology is only impressive when it disappears into the experience." copy="My USP is the bridge: I think in systems, but I build for humans. Every project starts with a real-world tension, then gets shaped into something clear, resilient and quietly powerful." /></div><div className="story-grid"><motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeUp} className="manifesto-card"><div className="card-index">01 / MANIFESTO</div><Sparkles className="manifesto-icon" /><h3>Make complexity feel like a superpower.</h3><p>From AI memory to civic systems, I’m drawn to problems that sit between people and possibility. The work is not just to make it function — it’s to make the next step feel obvious.</p><div className="signature">D.P.D <span>— engineering with intent</span></div></motion.div><div className="principles">{[['01', 'Start with the friction', 'Good software begins with a precise question, not a fashionable stack.'], ['02', 'Build the connective tissue', 'The best products make data, services and people move as one.'], ['03', 'Leave a clear trail', 'Readable code, useful docs and honest trade-offs are part of the product.']].map(([number, title, copy]) => <motion.div key={number} initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeUp} className="principle"><span>{number}</span><div><h3>{title}</h3><p>{copy}</p></div><ChevronRight size={18} /></motion.div>)}</div></div></section>

      <section id="projects" className="projects-section page-wrap"><SectionHeading label="Selected transmissions" title="Proof, not promises." copy="Your work is a constellation, not a list. Select a node to decode the problem, the system and the human outcome behind each build." /><div className="constellation-console"><div className="project-rail">{projects.map((project, index) => <button key={project.title} onClick={() => setSelectedProject(index)} className={selectedProject === index ? 'project-node selected' : 'project-node'}><span className="node-index">0{index + 1}</span><span><b>{project.title}</b><small>{project.type}</small></span><span className="node-pulse" /></button>)}</div><AnimatePresence mode="wait"><motion.article key={projects[selectedProject].title} initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -20 }} transition={{ duration: .3 }} className="project-console"><div className="console-glow" /><div className="console-meta"><span>ACTIVE TRANSMISSION / 0{selectedProject + 1}</span><a href={projects[selectedProject].githubUrl} target="_blank" rel="noreferrer"><Github size={17} /> source</a></div><div className="console-title"><h3>{projects[selectedProject].title}</h3><span>{projects[selectedProject].type}</span></div><p className="console-description">{projects[selectedProject].description}</p><div className="console-signal"><Zap size={16} /><strong>{projects[selectedProject].signal}</strong></div><div className="console-bottom"><div><span className="console-label">SYSTEM COMPONENTS</span><div className="project-tags">{projects[selectedProject].tech.map(tag => <span key={tag}>{tag}</span>)}</div></div><a href={projects[selectedProject].githubUrl} target="_blank" rel="noreferrer" className="project-link">Open the source <ArrowUpRight size={16} /></a></div><div className="console-coordinates">SIGNAL LOCKED <span /> HUMAN IMPACT DETECTED</div></motion.article></AnimatePresence></div></section>

      <section id="skills" className="toolkit-section page-wrap"><div className="toolkit-top"><SectionHeading label="The toolkit" title="The right tool is the one that serves the signal." copy="A flexible stack for going from a rough edge to a reliable release." /><div className="view-switch" role="group" aria-label="Toolkit view"><button className={view === 'systems' ? 'selected' : ''} onClick={() => setView('systems')}><Terminal size={15} /> Systems</button><button className={view === 'human' ? 'selected' : ''} onClick={() => setView('human')}><Sparkles size={15} /> Human side</button></div></div><AnimatePresence mode="wait"><motion.div key={view} initial={{ opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -14 }} transition={{ duration: 0.25 }} className="toolkit-content">{view === 'systems' ? <div className="skill-grid">{skillGroups.map(group => { const Icon = group.icon; return <div className="skill-group" key={group.title}><div className="skill-heading"><Icon size={19} /><h3>{group.title}</h3></div><div className="skill-list">{group.items.map(skill => <span key={skill}><SkillIcon skill={skill} size="sm" />{skill}</span>)}</div></div> })}</div> : <div className="human-grid"><div><span className="big-quote">“</span><p>I’m at my best when the brief is a little blurry, the problem matters, and there’s room to make the obvious answer better.</p><span className="quote-byline">— how I like to work</span></div><div className="human-points"><span><Check size={15} /> Curious before clever</span><span><Check size={15} /> Direct, kind communication</span><span><Check size={15} /> Document the why</span><span><Check size={15} /> Ship, listen, improve</span></div></div>}</motion.div></AnimatePresence></section>

      <section id="certifications" className="credentials-section page-wrap"><SectionHeading label="Signals of growth" title="Always in beta." /><div className="credentials-grid">{certifications.map(([title, issuer, year]) => <div className="credential" key={title}><div className="credential-mark"><Layers3 size={17} /></div><div><h3>{title}</h3><p>{issuer}</p></div><span>{year}</span></div>)}</div><div className="achievement"><div className="achievement-icon"><Trophy size={22} /></div><div><span className="eyebrow">RECOGNITION / DSCI INDIA</span><h3>Finalist — Cyber Security Innovation Challenge 1.0</h3><p>Building scalable full-stack solutions in a high-pressure, real-world team environment.</p></div><ArrowUpRight className="achievement-arrow" /></div></section>

      <section id="contact" className="contact-section page-wrap"><div className="contact-panel"><div className="contact-copy"><span className="eyebrow"><span className="eyebrow-dot" /> OPEN CHANNEL</span><h2>Have a hard problem?<br /><em>Let’s make it legible.</em></h2><p>Whether you’re building a product, untangling a system or simply have an interesting question, I’d love to hear the signal in it.</p><div className="contact-links"><a href="mailto:dddebiprasaddas2004@gmail.com"><Mail size={17} /> dddebiprasaddas2004@gmail.com</a><a href="tel:+918260057716"><Phone size={17} /> +91 82600 57716</a><span><MapPin size={17} /> Bhubaneswar, India</span></div></div><form action="https://formspree.io/f/xovlwakw" method="POST"><label>Your name<input type="text" name="name" required placeholder="A name I can remember" /></label><label>Your email<input type="email" name="email" required placeholder="you@somewhere.com" /></label><label>What are we solving?<textarea name="message" required rows={4} placeholder="Tell me about the interesting part..." /></label><input type="hidden" name="_subject" value="New signal from portfolio" /><button type="submit" className="button button-primary">Transmit message <ArrowUpRight size={18} /></button></form></div></section>
    </main>
    <footer className="footer page-wrap"><div><span className="footer-pulse" /> DESIGNED & BUILT BY DEBI PRASAD DAS</div><div className="footer-socials"><a href="https://github.com/developer4949-code" target="_blank" rel="noreferrer"><Github size={17} /></a><a href="https://www.linkedin.com/in/debi-prasad-das-458878292/" target="_blank" rel="noreferrer"><Linkedin size={17} /></a><span>© 2026</span></div></footer>
  </div>;
}

export default App;
