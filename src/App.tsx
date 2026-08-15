import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  ChevronDown,
  Code,
  Database,
  ExternalLink,
  FileText,
  Github,
  Linkedin,
  Mail,
  MapPin,
  Menu,
  Phone,
  Quote,
  Server,
  Trophy,
  X,
} from 'lucide-react';
import profileImage from './B123048_profile.png';
import iiitLogo from './iiit_logo_fevicon.png';
import logo from './logo-p.png';
import SkillIcon from './components/SkillIcon';

const resumeUrl =
  'https://drive.google.com/file/d/1nQzdzzTPedAhdAlc9-904MtEFX5g6pUe/view?usp=sharing';

const navItems = [
  { label: 'Education', id: 'education' },
  { label: 'Achievements', id: 'achievements' },
  { label: 'Skills', id: 'skills' },
  { label: 'Projects', id: 'projects' },
  { label: 'Certifications', id: 'certifications' },
  { label: 'Contact', id: 'contact' },
] as const;

const sectionIds = ['hero', 'education', 'achievements', 'skills', 'projects', 'certifications', 'contact'] as const;

const skillGroups = [
  {
    title: 'Frontend Development',
    icon: Code,
    items: ['React.js', 'JavaScript (ES6+)', 'HTML5', 'CSS3', 'Material UI (Basics)'],
  },
  {
    title: 'Backend Development',
    icon: Server,
    items: ['Java (Spring Boot)', 'Node.js (Learning)', 'RESTful APIs', 'JWT', 'MVC Architecture'],
  },
  {
    title: 'Cloud and Database',
    icon: Database,
    items: [
      'Firebase Firestore',
      'Realtime Database',
      'MySQL',
      'MongoDB (Learning)',
      'AWS (EC2, S3, Lambda, IAM)',
      'GitHub Actions',
      'Docker',
      'Kubernetes (Basics)',
      'Firebase Hosting',
    ],
  },
] as const;

const projects = [
  {
    title: 'Mnemosyne - AI Memory Platform',
    description:
      'Persistent memory layer for Large Language Models. Uses a browser extension directly connected to a FastAPI backend and structured vector stores to retain context across conversations.',
    tech: ['Python', 'FastAPI', 'PostgreSQL', 'Redis', 'Qdrant', 'Docker', 'Chrome Extension'],
    image: '',
    githubUrl: 'https://github.com/developer4949-code/mnemosyne',
    impact: 'Solves the statelessness of LLM assistants by acting as a digital hippocampus, reducing cognitive load and manual overhead for developers.',
  },
  {
    title: 'Torrent Distributed Engine',
    description:
      'A Highly Scalable, Event-Driven Job Execution Engine for Massive Workloads. Built on a Microservices Architecture using event-streaming and gRPC.',
    tech: ['Spring Boot', 'Apache Kafka', 'Zookeeper', 'Redis', 'PostgreSQL', 'React', 'gRPC'],
    image: '',
    githubUrl: 'https://github.com/developer4949-code/Torrent',
    impact: 'Handles hundreds of thousands of asynchronous tasks with absolute fault tolerance and dynamic fleet tracking.',
  },
  {
    title: 'News-Driven Stock Alert App - Cloud Financial Platform',
    description:
      'Real-time financial alert system with sentiment analysis and automated notifications using event-driven microservices.',
    tech: [
      'Kotlin',
      'Jetpack Compose',
      'Spring Boot',
      'AWS (SES, SNS, DynamoDB, Elastic Beanstalk, Pinpoint)',
      'Room DB',
      'WorkManager',
    ],
    image:
      'https://raw.githubusercontent.com/developer4949-code/stock-alert-app/refs/heads/ss-backend/Screenshot%202026-01-25%20104420.png',
    githubUrl: 'https://github.com/developer4949-code/stock-alert-app',
    impact: 'Empowers traders with real-time insights and automated decision support.',
  },
  {
    title: 'Fill It - Ride-Sharing for Tanker Fulfillment',
    description:
      'Scalable backend for real-time tanker ride-matching and lifecycle management with geolocation logic.',
    tech: ['Java 8+', 'Spring Boot', 'Gradle', 'Firebase', 'Google Groups', 'Docker'],
    image: 'https://raw.githubusercontent.com/developer4949-code/FILL-IT-App/refs/heads/main/4.png',
    githubUrl: 'https://github.com/developer4949-code/FILL-IT-App',
    impact: 'Improves gig economy efficiency and reduces logistics delays.',
  },
  {
    title: 'Institution Student Management System (ISMS)',
    description:
      'Comprehensive academic management platform with 50+ REST APIs, document handling and role-based access.',
    tech: ['Java 21', 'Spring Boot 3.4', 'Firebase', 'Gradle', 'Google Drive API', 'OpenCV'],
    image: 'https://portfolio-gules-seven-wbw6ip079v.vercel.app/2.png.jpg',
    githubUrl: 'https://github.com/developer4949-code/ISMS-Fullstack',
    impact: 'Reduces manual admin work and improves data accuracy in institutions.',
  },
  {
    title: 'SuchnaSangam - Government Grievance and Alert Portal',
    description:
      'Real-time citizen grievance and district-level alert system with secure role-based access.',
    tech: ['Java 17', 'Spring Boot 3.5.0', 'Firebase', 'Gradle', 'Google Cloud APIs', 'Docker', 'Lombok'],
    image: 'https://portfolio-gules-seven-wbw6ip079v.vercel.app/1.png',
    githubUrl: 'https://github.com/developer4949-code/Suchna-Sangam-Fullstack',
    impact: 'Promotes transparency and faster resolution of public complaints.',
  },
] as const;

const certifications = [
  {
    title: 'AWS Cloud Practitioner Essentials',
    subtitle: 'AWS Cloud Practitioner Essentials',
    platform: 'AWS Skill Builder',
    year: 'Dec 2025',
    mark: 'AWS',
  },
  {
    title: 'AWS Cloud Quest: Cloud Practitioner',
    subtitle: 'AWS Cloud Quest: Cloud Practitioner',
    platform: 'AWS Training and Certification',
    year: 'Dec 2025',
    mark: 'AC',
  },
  {
    title: 'Spring Boot REST API Development',
    subtitle: 'Spring Boot REST API Development',
    platform: 'Spring Academy',
    year: '2024',
    mark: 'SB',
  },
  {
    title: 'Android Development',
    subtitle: 'The Complete Android Oreo Developer Course',
    platform: 'Udemy',
    year: '2023',
    mark: 'AD',
  },
] as const;

const achievements = [
  {
    title: 'Finalist',
    event: 'Cyber Security Innovation Challenge (CSIC) 1.0',
    organizer: 'DSCI India',
    category: 'Cyber Security',
    description: 'Finalist at CSIC 1.0 — contributing to the development of scalable full-stack solutions and real-time application features in a fast-paced, high-pressure team environment.',
  }
] as const;

const quotes = [
  {
    body: '"The only way to do great work is to love what you do."',
    author: 'Steve Jobs',
    role: 'Co-founder of Apple',
  },
  {
    body:
      '"Measuring programming progress by lines of code is like measuring aircraft building progress by weight."',
    author: 'Bill Gates',
    role: 'Co-founder of Microsoft',
  },
] as const;


const fadeInUp = {
  hidden: { opacity: 0, y: 40 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: 'easeOut' } }
};

const staggerContainer = {
  hidden: { opacity: 0 },
  visible: { opacity: 1, transition: { staggerChildren: 0.1 } }
};

function SectionIntro({ eyebrow, title, description }: { eyebrow: string, title: string, description?: string }) {
  return (
    <motion.div 
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, margin: "-100px" }}
      variants={fadeInUp}
      className="mx-auto mb-16 max-w-3xl text-center"
    >
      <span className="text-primary font-bold tracking-widest uppercase text-sm">{eyebrow}</span>
      <h2 className="mt-4 text-4xl md:text-5xl font-bold text-white tracking-tight">{title}</h2>
      {description && <p className="mt-6 text-lg text-gray-400">{description}</p>}
    </motion.div>
  );
}

function App() {
  const [activeSection, setActiveSection] = useState('hero');
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      const scrollPosition = window.scrollY + window.innerHeight * 0.3;
      for (const section of sectionIds) {
        const element = document.getElementById(section);
        if (element) {
          const { offsetTop, offsetHeight } = element;
          if (scrollPosition >= offsetTop && scrollPosition < offsetTop + offsetHeight) {
            setActiveSection(section);
          }
        }
      }
    };
    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
    setIsMobileMenuOpen(false);
  };

  return (
    <div className="relative min-h-screen">
      <div className="fixed inset-0 overflow-hidden pointer-events-none z-0">
        <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] rounded-full bg-blue-600/10 blur-[120px] animate-blob"></div>
        <div className="absolute top-[20%] right-[-10%] w-[30%] h-[50%] rounded-full bg-violet-600/10 blur-[120px] animate-blob" style={{ animationDelay: '2s' }}></div>
        <div className="absolute bottom-[-10%] left-[20%] w-[40%] h-[40%] rounded-full bg-cyan-600/10 blur-[120px] animate-blob" style={{ animationDelay: '4s' }}></div>
      </div>

      <nav className={`fixed left-0 right-0 top-0 z-50 transition-all duration-300 ${
          activeSection === 'hero' ? 'bg-transparent' : 'bg-background/80 backdrop-blur-lg border-b border-white/10'
        }`}
      >
        <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4">
          <motion.button
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5 }}
            onClick={() => scrollToSection('hero')}
            className="flex items-center gap-4 group"
          >
            <div className="p-2 rounded-xl bg-white/5 border border-white/10 group-hover:border-primary/50 transition-colors">
              <img src={logo} alt="Logo" className="h-8 w-auto" />
            </div>
            <div className="text-left">
              <span className="block text-xs uppercase tracking-widest text-primary">Portfolio</span>
              <span className="block text-sm font-semibold text-white">Debi Prasad Das</span>
            </div>
          </motion.button>

          <div className="hidden md:flex items-center gap-1">
            {navItems.map((item) => (
              <button
                key={item.id}
                onClick={() => scrollToSection(item.id)}
                className={`px-4 py-2 rounded-full text-sm font-medium transition-all ${
                  activeSection === item.id
                    ? 'bg-white/10 text-white'
                    : 'text-gray-400 hover:text-white hover:bg-white/5'
                }`}
              >
                {item.label}
              </button>
            ))}
            <a
              href={resumeUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="ml-4 btn-primary text-sm px-5 py-2.5"
            >
              <FileText className="h-4 w-4 mr-2" />
              Resume
            </a>
          </div>

          <button
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            className="md:hidden p-2 rounded-full bg-white/5 text-gray-300 hover:text-white"
          >
            {isMobileMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
          </button>
        </div>

        <AnimatePresence>
          {isMobileMenuOpen && (
            <motion.div
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: 'auto', opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              className="md:hidden bg-background/95 backdrop-blur-xl border-b border-white/10 overflow-hidden"
            >
              <div className="p-4 flex flex-col gap-2">
                {navItems.map((item) => (
                  <button
                    key={item.id}
                    onClick={() => scrollToSection(item.id)}
                    className={`text-left px-4 py-3 rounded-xl ${
                      activeSection === item.id ? 'bg-white/10 text-white' : 'text-gray-400'
                    }`}
                  >
                    {item.label}
                  </button>
                ))}
                <a
                  href={resumeUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-2 w-full btn-primary justify-center"
                >
                  <FileText className="h-4 w-4 mr-2" />
                  View Resume
                </a>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </nav>

      <main className="relative z-10">
        <section id="hero" className="min-h-screen flex items-center justify-center pt-24 pb-12 px-6">
          <div className="max-w-7xl w-full grid lg:grid-cols-2 gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, y: 50 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="glass-panel p-6 md:p-10 rounded-[2rem] relative overflow-hidden"
            >
              <div className="absolute inset-0 bg-gradient-to-br from-primary/10 to-transparent pointer-events-none"></div>
              <span className="text-primary font-bold tracking-widest uppercase text-sm">Full-stack Developer & Cloud Enthusiast</span>
              <h1 className="mt-4 text-4xl md:text-5xl font-extrabold text-white leading-tight">
                Hi, I'm <br />
                <span className="text-gradient">Debi Prasad Das</span>
              </h1>
              
              <div className="mt-6 text-gray-300 text-base leading-relaxed space-y-4">
                <p>
                  Experienced in building real-world apps using Java, Spring Boot, React.js, Firebase, Android, and RESTful APIs. 
                  Comfortable with Docker, GitHub Actions, AWS basics, and Kubernetes fundamentals.
                </p>
                <p>
                  Passionate about clean code and solving practical problems. I enjoy exploring new cloud/mobile tools and contributing to open-source.
                </p>
              </div>

              <div className="mt-8 flex flex-wrap gap-4">
                <a href="mailto:dddebiprasaddas2004@gmail.com" className="skill-badge hover:border-primary/50 cursor-pointer">
                  <Mail className="h-4 w-4 text-primary" /> dddebiprasaddas2004@gmail.com
                </a>
                <a href="tel:+918260057716" className="skill-badge hover:border-primary/50 cursor-pointer">
                  <Phone className="h-4 w-4 text-primary" /> +91-8260057716
                </a>
                <span className="skill-badge">
                  <MapPin className="h-4 w-4 text-primary" /> Bhubaneswar, India
                </span>
              </div>

              <div className="mt-10 flex flex-col sm:flex-row gap-4">
                <button onClick={() => scrollToSection('projects')} className="btn-primary">
                  Explore Projects
                </button>
                <button onClick={() => scrollToSection('contact')} className="btn-secondary">
                  Get In Touch
                </button>
              </div>

              <div className="mt-10 flex gap-4">
                <a href="https://github.com/developer4949-code" target="_blank" rel="noopener noreferrer" className="p-3 rounded-full bg-white/5 border border-white/10 hover:bg-primary/20 hover:border-primary/50 transition-colors text-white">
                  <Github className="h-5 w-5" />
                </a>
                <a href="https://www.linkedin.com/in/debi-prasad-das-458878292/" target="_blank" rel="noopener noreferrer" className="p-3 rounded-full bg-white/5 border border-white/10 hover:bg-primary/20 hover:border-primary/50 transition-colors text-white">
                  <Linkedin className="h-5 w-5" />
                </a>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.8, delay: 0.4 }}
              className="relative hidden lg:flex justify-center"
            >
              <div className="absolute inset-0 bg-gradient-to-tr from-primary/30 to-violet-500/30 blur-3xl rounded-full"></div>
              <div className="relative rounded-[2.5rem] border border-white/10 overflow-hidden glass-panel p-2 shadow-2xl max-w-sm w-full mx-auto">
                <img src={profileImage} alt="Debi Prasad Das" className="w-full h-auto rounded-[2rem] object-cover aspect-[4/5]" />
              </div>
              <motion.div 
                animate={{ y: [0, -10, 0] }}
                transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
                className="absolute -bottom-6 -left-6 glass-panel p-4 rounded-2xl flex items-center gap-4"
              >
                <div className="p-3 rounded-xl bg-white/10 text-primary">
                  <MapPin className="h-6 w-6" />
                </div>
                <div>
                  <p className="text-xs text-gray-400 uppercase tracking-wider font-bold">Location</p>
                  <p className="text-white font-medium">Bhubaneswar, India</p>
                </div>
              </motion.div>
            </motion.div>
          </div>
        </section>

        <section id="education" className="py-24 px-6 relative">
          <div className="max-w-7xl mx-auto">
            <SectionIntro eyebrow="Academic Foundation" title="Education" />
            
            <motion.div
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: "-100px" }}
              variants={staggerContainer}
              className="grid lg:grid-cols-[1.5fr_1fr] gap-6"
            >
              <motion.div variants={fadeInUp} className="glass-card p-8 md:p-10 flex flex-col sm:flex-row gap-8 items-start relative overflow-hidden">
                <div className="absolute top-0 left-0 w-2 h-full bg-gradient-to-b from-primary to-violet-500"></div>
                <div className="p-4 rounded-2xl bg-white/5 border border-white/10 shrink-0">
                  <img src={iiitLogo} alt="IIIT" className="w-16 h-16 object-contain" />
                </div>
                <div>
                  <h3 className="text-xl md:text-2xl font-bold text-white mb-2">B.Tech in Computer Science and Engineering</h3>
                  <p className="text-primary font-medium mb-4">International Institute of Information Technology, Bhubaneswar</p>
                  <p className="text-gray-400">2023 - 2027</p>
                </div>
              </motion.div>
              
              <div className="grid gap-6">
                <motion.div variants={fadeInUp} className="glass-card p-8 flex flex-col justify-center">
                  <p className="text-gray-400 text-sm uppercase tracking-wider font-bold mb-2">Performance</p>
                  <p className="text-5xl font-extrabold text-white">8.7 <span className="text-lg text-gray-500 font-medium">CGPA</span></p>
                </motion.div>
              </div>
            </motion.div>
          </div>
        </section>

        <section id="achievements" className="py-24 px-6 relative">
          <div className="max-w-7xl mx-auto">
            <SectionIntro eyebrow="Recognition" title="Achievements" />

            <motion.div 
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: "-100px" }}
              variants={staggerContainer}
              className="grid gap-6"
            >
              {achievements.map((achievement, idx) => (
                <motion.div key={idx} variants={fadeInUp} className="glass-card p-8 md:p-10 flex flex-col md:flex-row gap-8 items-start relative overflow-hidden">
                  <div className="absolute top-0 left-0 w-2 h-full bg-gradient-to-b from-primary to-violet-500"></div>
                  <div className="p-4 rounded-2xl bg-white/5 border border-white/10 shrink-0 text-primary">
                    <Trophy className="w-10 h-10" />
                  </div>
                  <div className="flex-1">
                    <div className="flex flex-col md:flex-row md:items-center justify-between mb-2 gap-4">
                      <h3 className="text-xl md:text-2xl font-bold text-white">{achievement.event}</h3>
                      <span className="px-4 py-1.5 rounded-full bg-primary/10 border border-primary/20 text-primary text-sm font-bold uppercase tracking-wider whitespace-nowrap">
                        🏆 {achievement.title}
                      </span>
                    </div>
                    <p className="text-gray-300 text-lg mb-4">{achievement.description}</p>
                    <div className="flex flex-wrap items-center gap-x-6 gap-y-2 text-sm">
                      <span className="text-gray-400 font-medium">Organizer: <span className="text-white">{achievement.organizer}</span></span>
                      <span className="text-gray-400 font-medium">Category: <span className="text-white">{achievement.category}</span></span>
                    </div>
                  </div>
                </motion.div>
              ))}
            </motion.div>
          </div>
        </section>

        <section id="skills" className="py-24 px-6 relative">
          <div className="max-w-7xl mx-auto">
            <SectionIntro eyebrow="Capability Map" title="Skills & Technologies" />

            <motion.div 
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: "-100px" }}
              variants={staggerContainer}
              className="grid lg:grid-cols-3 gap-6"
            >
              {skillGroups.map((group, idx) => {
                const Icon = group.icon;
                return (
                  <motion.div key={idx} variants={fadeInUp} className="glass-card p-8">
                    <div className="flex items-center gap-4 mb-8">
                      <div className="p-3 rounded-xl bg-white/5 text-primary border border-white/10">
                        <Icon className="h-6 w-6" />
                      </div>
                      <h3 className="text-xl font-bold text-white">{group.title}</h3>
                    </div>
                    <div className="flex flex-wrap gap-2">
                      {group.items.map((item, i) => (
                        <span key={i} className="skill-badge">
                          <SkillIcon skill={item} size="sm" />
                          {item}
                        </span>
                      ))}
                    </div>
                  </motion.div>
                )
              })}
            </motion.div>
          </div>
        </section>

        <section id="projects" className="py-24 px-6 relative">
          <div className="max-w-7xl mx-auto">
            <SectionIntro eyebrow="Selected Work" title="Featured Projects" />

            <motion.div 
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: "-100px" }}
              variants={staggerContainer}
              className="grid md:grid-cols-2 lg:grid-cols-3 gap-6"
            >
              {projects.map((project, idx) => (
                <motion.div key={idx} variants={fadeInUp} className="glass-card flex flex-col overflow-hidden group">
                  <div className="p-8 flex-1 flex flex-col">
                    <h3 className="text-2xl font-bold text-white mb-4 group-hover:text-primary transition-colors">{project.title}</h3>
                    <p className="text-gray-400 mb-6 flex-1">{project.description}</p>
                    
                    <div className="mb-6 p-4 rounded-xl bg-white/5 border border-white/5">
                      <p className="text-xs font-bold text-primary uppercase tracking-wider mb-2">Impact</p>
                      <p className="text-sm text-gray-300">{project.impact}</p>
                    </div>

                    <div className="flex flex-wrap gap-2 mb-8">
                      {project.tech.map((t, i) => (
                        <span key={i} className="px-3 py-1 rounded-full bg-white/5 border border-white/10 text-xs text-gray-300">
                          {t}
                        </span>
                      ))}
                    </div>

                    <a href={project.githubUrl} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 text-white hover:text-primary transition-colors text-sm font-bold uppercase tracking-wider mt-auto">
                      <Github className="h-4 w-4" /> View Source <ExternalLink className="h-4 w-4" />
                    </a>
                  </div>
                </motion.div>
              ))}
            </motion.div>
          </div>
        </section>

        <section id="certifications" className="py-24 px-6 relative">
          <div className="max-w-7xl mx-auto">
            <SectionIntro eyebrow="Proof of Practice" title="Certifications" />

            <motion.div 
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: "-100px" }}
              variants={staggerContainer}
              className="grid md:grid-cols-2 gap-6"
            >
              {certifications.map((cert, idx) => (
                <motion.div key={idx} variants={fadeInUp} className="glass-card p-8 flex items-start gap-6">
                  <div className="p-4 rounded-2xl bg-white/5 border border-white/10 text-xl font-bold text-primary flex items-center justify-center w-16 h-16 shrink-0">
                    {cert.mark}
                  </div>
                  <div className="flex-1">
                    <h3 className="text-xl font-bold text-white mb-2">{cert.title}</h3>
                    <p className="text-gray-400 mb-4">{cert.subtitle}</p>
                    <div className="flex justify-between items-center text-sm border-t border-white/10 pt-4 mt-2">
                      <span className="text-primary font-medium">{cert.platform}</span>
                      <span className="text-gray-500 uppercase tracking-widest">{cert.year}</span>
                    </div>
                  </div>
                </motion.div>
              ))}
            </motion.div>
          </div>
        </section>

        <section id="quotes" className="py-24 px-6 relative">
          <div className="max-w-7xl mx-auto">
            <SectionIntro eyebrow="Design Pause" title="Inspirational Tech Wisdom" />

            <motion.div 
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: "-100px" }}
              variants={staggerContainer}
              className="grid md:grid-cols-2 gap-6"
            >
              {quotes.map((quote, idx) => (
                <motion.div key={idx} variants={fadeInUp} className="glass-card p-10 flex flex-col">
                  <Quote className="h-10 w-10 text-primary mb-6 opacity-50" />
                  <p className="text-xl md:text-2xl text-white font-serif italic mb-8 flex-1 leading-relaxed">
                    {quote.body}
                  </p>
                  <div className="border-t border-white/10 pt-6">
                    <p className="text-lg font-bold text-white">{quote.author}</p>
                    <p className="text-primary text-sm uppercase tracking-wider">{quote.role}</p>
                  </div>
                </motion.div>
              ))}
            </motion.div>
          </div>
        </section>

        <section id="contact" className="py-24 px-6 relative pb-32">
          <div className="max-w-7xl mx-auto">
            <SectionIntro eyebrow="Open for Collaboration" title="Let's Work Together" />

            <div className="grid lg:grid-cols-2 gap-12">
              <motion.div 
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true }}
                variants={fadeInUp}
                className="glass-card p-8 md:p-12"
              >
                <h3 className="text-3xl font-bold text-white mb-6">Reach Out</h3>
                <p className="text-gray-400 text-lg mb-10">
                  I'm always excited about new opportunities, challenging projects, and meaningful collaborations.
                </p>

                <div className="space-y-6">
                  <a href="mailto:dddebiprasaddas2004@gmail.com" className="flex items-center gap-6 p-4 rounded-2xl bg-white/5 border border-white/10 hover:border-primary/50 transition-colors group">
                    <div className="p-4 rounded-xl bg-white/5 text-primary group-hover:scale-110 transition-transform">
                      <Mail className="h-6 w-6" />
                    </div>
                    <div>
                      <p className="text-sm font-bold text-gray-500 uppercase tracking-widest mb-1">Email</p>
                      <p className="text-white text-lg font-medium">dddebiprasaddas2004@gmail.com</p>
                    </div>
                  </a>
                  
                  <a href="tel:+918260057716" className="flex items-center gap-6 p-4 rounded-2xl bg-white/5 border border-white/10 hover:border-primary/50 transition-colors group">
                    <div className="p-4 rounded-xl bg-white/5 text-primary group-hover:scale-110 transition-transform">
                      <Phone className="h-6 w-6" />
                    </div>
                    <div>
                      <p className="text-sm font-bold text-gray-500 uppercase tracking-widest mb-1">Phone</p>
                      <p className="text-white text-lg font-medium">+91-8260057716</p>
                    </div>
                  </a>
                </div>
              </motion.div>

              <motion.div
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true }}
                variants={fadeInUp}
              >
                <form action="https://formspree.io/f/xovlwakw" method="POST" className="glass-card p-8 md:p-12 flex flex-col gap-6">
                  <div>
                    <label className="block text-sm font-bold text-gray-500 uppercase tracking-widest mb-2">Your Name</label>
                    <input type="text" name="name" required className="w-full bg-white/5 border border-white/10 rounded-xl px-5 py-4 text-white focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary transition-all" />
                  </div>
                  <div>
                    <label className="block text-sm font-bold text-gray-500 uppercase tracking-widest mb-2">Your Email</label>
                    <input type="email" name="email" required className="w-full bg-white/5 border border-white/10 rounded-xl px-5 py-4 text-white focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary transition-all" />
                  </div>
                  <div>
                    <label className="block text-sm font-bold text-gray-500 uppercase tracking-widest mb-2">Your Message</label>
                    <textarea name="message" rows={5} required className="w-full bg-white/5 border border-white/10 rounded-xl px-5 py-4 text-white focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary transition-all resize-none"></textarea>
                  </div>
                  <input type="hidden" name="_subject" value="New message from portfolio site" />
                  <button type="submit" className="btn-primary w-full mt-4 text-lg">Send Message</button>
                </form>
              </motion.div>
            </div>
          </div>
        </section>
      </main>

      <footer className="border-t border-white/10 py-8 text-center bg-background/50 backdrop-blur-md relative z-10">
        <p className="text-gray-500 text-sm font-medium">© 2026 Debi Prasad Das. All Rights Reserved.</p>
      </footer>
    </div>
  );
}

export default App;
