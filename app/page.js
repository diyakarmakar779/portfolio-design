'use client';

import { useState, useEffect } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { ArrowUpRight, Mail, Linkedin, Dribbble, Github, ChevronDown } from 'lucide-react';

// Animation variants
const fadeInUp = {
  initial: { opacity: 0, y: 30 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.6, ease: [0.22, 1, 0.36, 1] }
};

const staggerContainer = {
  animate: {
    transition: {
      staggerChildren: 0.1
    }
  }
};

// Projects data
const projects = [
  {
    id: 1,
    title: 'Mindful Finance',
    description: 'Redesigning the mobile banking experience to reduce financial anxiety and promote healthier spending habits.',
    tags: ['UX Research', 'Mobile Design', 'Fintech'],
    year: '2024'
  },
  {
    id: 2,
    title: 'Healthcare Connect',
    description: 'A patient-centered telehealth platform that simplifies remote consultations and medical record management.',
    tags: ['Healthcare', 'UX/UI', 'Accessibility'],
    year: '2024'
  },
  {
    id: 3,
    title: 'Sustainable Marketplace',
    description: 'E-commerce platform connecting conscious consumers with eco-friendly brands and transparent supply chains.',
    tags: ['E-commerce', 'Sustainability', 'Product Design'],
    year: '2023'
  },
  {
    id: 4,
    title: 'Learning Pathways',
    description: 'Personalized education platform using adaptive learning to create custom curriculum for each student.',
    tags: ['EdTech', 'AI/ML', 'User Research'],
    year: '2023'
  }
];

// Project Card Component
function ProjectCard({ project, index }) {
  const [isHovered, setIsHovered] = useState(false);

  return (
    <motion.div
      variants={fadeInUp}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      className="group relative"
    >
      <div className="relative overflow-hidden rounded-2xl bg-card border border-border/50 p-8 transition-all duration-500 hover:border-border card-glow cursor-pointer">
        <div className="flex justify-between items-start mb-6">
          <span className="text-sm text-muted-foreground font-mono">{project.year}</span>
          <motion.div
            animate={{ rotate: isHovered ? 45 : 0, scale: isHovered ? 1.1 : 1 }}
            transition={{ duration: 0.3 }}
          >
            <ArrowUpRight className="w-5 h-5 text-muted-foreground group-hover:text-foreground transition-colors" />
          </motion.div>
        </div>
        
        <h3 className="text-2xl font-semibold mb-3 text-foreground group-hover:text-gradient transition-all duration-300">
          {project.title}
        </h3>
        
        <p className="text-muted-foreground leading-relaxed mb-6">
          {project.description}
        </p>
        
        <div className="flex flex-wrap gap-2">
          {project.tags.map((tag, i) => (
            <span
              key={i}
              className="px-3 py-1 text-xs font-medium rounded-full bg-secondary text-secondary-foreground border border-border/50"
            >
              {tag}
            </span>
          ))}
        </div>

        {/* Subtle gradient overlay on hover */}
        <div className="absolute inset-0 bg-gradient-to-t from-white/[0.02] to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none rounded-2xl" />
      </div>
    </motion.div>
  );
}

// Navigation Component
function Navigation() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <motion.nav
      initial={{ y: -20, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.6, delay: 0.2 }}
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${scrolled ? 'bg-background/80 backdrop-blur-xl border-b border-border/50' : ''}`}
    >
      <div className="max-w-6xl mx-auto px-6 py-5 flex justify-between items-center">
        <a href="#" className="text-lg font-semibold text-foreground">
          SC.
        </a>
        <div className="flex items-center gap-8">
          <a href="#about" className="text-sm text-muted-foreground hover:text-foreground transition-colors">About</a>
          <a href="#work" className="text-sm text-muted-foreground hover:text-foreground transition-colors">Work</a>
          <a href="#contact" className="text-sm text-muted-foreground hover:text-foreground transition-colors">Contact</a>
        </div>
      </div>
    </motion.nav>
  );
}

// Hero Section
function HeroSection() {
  const { scrollY } = useScroll();
  const y = useTransform(scrollY, [0, 500], [0, 150]);
  const opacity = useTransform(scrollY, [0, 300], [1, 0]);

  return (
    <section className="min-h-screen flex flex-col justify-center items-center relative px-6">
      <motion.div
        style={{ y, opacity }}
        className="max-w-4xl mx-auto text-center"
      >
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, delay: 0.3 }}
          className="mb-6"
        >
          <span className="inline-block px-4 py-2 rounded-full text-sm font-medium bg-secondary border border-border/50 text-muted-foreground">
            UX Designer • San Francisco
          </span>
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.5 }}
          className="text-5xl md:text-7xl lg:text-8xl font-bold tracking-tight mb-8 leading-[1.1]"
        >
          <span className="text-gradient">I design meaningful</span>
          <br />
          <span className="text-foreground">digital experiences.</span>
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.7 }}
          className="text-xl text-muted-foreground max-w-2xl mx-auto leading-relaxed"
        >
          Creating intuitive products that connect people and technology through thoughtful, human-centered design.
        </motion.p>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.8, delay: 1 }}
          className="mt-12"
        >
          <a
            href="#work"
            className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-foreground text-background font-medium hover:bg-foreground/90 transition-colors"
          >
            View My Work
            <ArrowUpRight className="w-4 h-4" />
          </a>
        </motion.div>
      </motion.div>

      {/* Scroll indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.5 }}
        className="absolute bottom-10 left-1/2 -translate-x-1/2"
      >
        <motion.div
          animate={{ y: [0, 10, 0] }}
          transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
        >
          <ChevronDown className="w-6 h-6 text-muted-foreground" />
        </motion.div>
      </motion.div>

      {/* Subtle background glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] rounded-full bg-gradient-to-r from-white/[0.02] to-transparent blur-3xl pointer-events-none" />
    </section>
  );
}

// About Section
function AboutSection() {
  return (
    <section id="about" className="py-32 px-6">
      <motion.div
        initial="initial"
        whileInView="animate"
        viewport={{ once: true, margin: "-100px" }}
        variants={staggerContainer}
        className="max-w-4xl mx-auto"
      >
        <motion.span
          variants={fadeInUp}
          className="text-sm font-mono text-muted-foreground mb-6 block"
        >
          01 — About
        </motion.span>

        <motion.h2
          variants={fadeInUp}
          className="text-3xl md:text-4xl font-semibold mb-8 leading-relaxed"
        >
          I'm Sarah Chen, a UX designer passionate about creating products that feel natural and empowering.
        </motion.h2>

        <motion.div variants={fadeInUp} className="space-y-6 text-lg text-muted-foreground leading-relaxed">
          <p>
            With over 8 years of experience spanning fintech, healthcare, and consumer products, I've learned that the best design is often invisible — it removes friction and helps people accomplish their goals effortlessly.
          </p>
          <p>
            I believe in research-driven design, collaborative processes, and the power of iteration. Every project starts with understanding the people we're designing for and ends with measurable impact.
          </p>
          <p className="text-foreground/80">
            When I'm not designing, I'm traveling and exploring new perspectives. There's something about experiencing different cultures and ways of life that continually refreshes my approach to design.
          </p>
        </motion.div>

        <motion.div
          variants={fadeInUp}
          className="mt-12 flex flex-wrap gap-6"
        >
          {['User Research', 'Product Strategy', 'Interaction Design', 'Design Systems', 'Prototyping'].map((skill, i) => (
            <span key={i} className="px-4 py-2 rounded-lg bg-secondary border border-border/50 text-sm font-medium text-foreground">
              {skill}
            </span>
          ))}
        </motion.div>
      </motion.div>
    </section>
  );
}

// Work Section
function WorkSection() {
  return (
    <section id="work" className="py-32 px-6">
      <motion.div
        initial="initial"
        whileInView="animate"
        viewport={{ once: true, margin: "-100px" }}
        variants={staggerContainer}
        className="max-w-6xl mx-auto"
      >
        <motion.span
          variants={fadeInUp}
          className="text-sm font-mono text-muted-foreground mb-6 block"
        >
          02 — Selected Work
        </motion.span>

        <motion.h2
          variants={fadeInUp}
          className="text-3xl md:text-4xl font-semibold mb-16"
        >
          Projects that made an impact
        </motion.h2>

        <motion.div
          variants={staggerContainer}
          className="grid md:grid-cols-2 gap-6"
        >
          {projects.map((project, index) => (
            <ProjectCard key={project.id} project={project} index={index} />
          ))}
        </motion.div>
      </motion.div>
    </section>
  );
}

// Contact Section
function ContactSection() {
  return (
    <section id="contact" className="py-32 px-6">
      <motion.div
        initial="initial"
        whileInView="animate"
        viewport={{ once: true, margin: "-100px" }}
        variants={staggerContainer}
        className="max-w-4xl mx-auto text-center"
      >
        <motion.span
          variants={fadeInUp}
          className="text-sm font-mono text-muted-foreground mb-6 block"
        >
          03 — Contact
        </motion.span>

        <motion.h2
          variants={fadeInUp}
          className="text-4xl md:text-5xl lg:text-6xl font-bold mb-8"
        >
          Let's work together
        </motion.h2>

        <motion.p
          variants={fadeInUp}
          className="text-xl text-muted-foreground mb-12 max-w-xl mx-auto"
        >
          Have a project in mind? I'd love to hear about it. Let's create something meaningful together.
        </motion.p>

        <motion.div variants={fadeInUp} className="mb-16">
          <a
            href="mailto:hello@sarahchen.design"
            className="inline-flex items-center gap-3 text-2xl md:text-3xl font-medium text-foreground hover:text-muted-foreground transition-colors group"
          >
            hello@sarahchen.design
            <ArrowUpRight className="w-6 h-6 group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
          </a>
        </motion.div>

        <motion.div
          variants={fadeInUp}
          className="flex justify-center gap-6"
        >
          {[
            { icon: Linkedin, href: '#', label: 'LinkedIn' },
            { icon: Dribbble, href: '#', label: 'Dribbble' },
            { icon: Github, href: '#', label: 'GitHub' }
          ].map(({ icon: Icon, href, label }) => (
            <a
              key={label}
              href={href}
              className="p-4 rounded-xl bg-secondary border border-border/50 text-muted-foreground hover:text-foreground hover:border-border transition-all hover:scale-105"
              aria-label={label}
            >
              <Icon className="w-5 h-5" />
            </a>
          ))}
        </motion.div>
      </motion.div>
    </section>
  );
}

// Footer
function Footer() {
  return (
    <footer className="py-8 px-6 border-t border-border/50">
      <div className="max-w-6xl mx-auto flex flex-col md:flex-row justify-between items-center gap-4">
        <p className="text-sm text-muted-foreground">
          © 2025 Sarah Chen. Designed with intention.
        </p>
        <p className="text-sm text-muted-foreground">
          Currently available for new projects
        </p>
      </div>
    </footer>
  );
}

// Main App
export default function App() {
  return (
    <main className="relative">
      <Navigation />
      <HeroSection />
      <AboutSection />
      <WorkSection />
      <ContactSection />
      <Footer />
    </main>
  );
}
