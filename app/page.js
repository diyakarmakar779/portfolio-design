'use client';

import { useState, useEffect, useRef } from 'react';
import { motion, useScroll, useTransform, AnimatePresence } from 'framer-motion';
import { ArrowUpRight, Linkedin, Dribbble, Github, ChevronDown, X } from 'lucide-react';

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

// Skills data for floating chips with gradients
const skills = [
  { label: 'Data-driven Designer', x: '3%', y: '20%', delay: 0, gradient: 'from-violet-500/30 to-purple-600/30', hoverGradient: 'from-violet-500/50 to-purple-600/50' },
  { label: 'UI/UX', x: '85%', y: '12%', delay: 0.2, gradient: 'from-cyan-500/30 to-blue-600/30', hoverGradient: 'from-cyan-500/50 to-blue-600/50' },
  { label: 'Wireframing', x: '2%', y: '75%', delay: 0.4, gradient: 'from-emerald-500/30 to-teal-600/30', hoverGradient: 'from-emerald-500/50 to-teal-600/50' },
  { label: 'Prototyping', x: '88%', y: '70%', delay: 0.6, gradient: 'from-rose-500/30 to-pink-600/30', hoverGradient: 'from-rose-500/50 to-pink-600/50' },
  { label: 'User Research', x: '5%', y: '48%', delay: 0.8, gradient: 'from-amber-500/30 to-orange-600/30', hoverGradient: 'from-amber-500/50 to-orange-600/50' },
  { label: 'Claude Code', x: '82%', y: '42%', delay: 1, gradient: 'from-indigo-500/30 to-violet-600/30', hoverGradient: 'from-indigo-500/50 to-violet-600/50' },
];

// Projects data
const projects = [
  {
  id: 2,
  title: 'Habitual — Personalized Commerce',
  description: 'Reducing decision fatigue through a personalized shopping experience driven by user behavior.',
  fullDescription: `Habitual is a concept eCommerce platform designed to rethink how people discover products in an age of overwhelming choice. Today’s users are constantly exposed to endless options, often leading to decision fatigue and time wasted searching for what actually fits their needs.

This project explores how personalization can shift the experience from searching to discovering. By leveraging behavioral signals such as past purchases, browsing patterns, and user interests, Habitual delivers curated product recommendations that feel intuitive and relevant.

The design focuses on creating a calm, frictionless experience — removing clutter, simplifying decision-making, and guiding users toward meaningful choices without overwhelming them. Instead of forcing users to adapt to the platform, Habitual adapts to the user, making the experience feel effortless and human.

The outcome is a more intentional shopping journey that prioritizes clarity, reduces cognitive load, and allows users to focus on what matters beyond the screen.`,
  tags: ['UX Design', 'E-commerce', 'Personalization'],
  year: '2024',
  role: 'UX Designer',
  impact: 'Reduced decision fatigue and created a more intuitive, user-centered shopping experience.',
  color: 'from-purple-500/20 to-pink-500/20'
},
  {
    id: 2,
    title: 'Healthcare Connect',
    description: 'A patient-centered telehealth platform that simplifies remote consultations and medical record management.',
    fullDescription: 'Designed an end-to-end telehealth experience that bridges the gap between patients and healthcare providers. Key features include seamless video consultations, integrated health records, prescription management, and accessibility-first design ensuring the platform works for users of all abilities. The platform saw a 40% increase in patient satisfaction scores.',
    tags: ['Healthcare', 'UX/UI', 'Accessibility'],
    year: '2024',
    role: 'Senior Product Designer',
    duration: '8 months',
    color: 'from-emerald-500/20 to-teal-500/20'
  },
  {
    id: 3,
    title: 'Sustainable Marketplace',
    description: 'E-commerce platform connecting conscious consumers with eco-friendly brands and transparent supply chains.',
    fullDescription: 'Created a marketplace that puts sustainability at the forefront of the shopping experience. Features include carbon footprint tracking for each purchase, supply chain transparency tools, and a community-driven review system focused on environmental impact. The platform helped reduce average customer carbon footprint by 23%.',
    tags: ['E-commerce', 'Sustainability', 'Product Design'],
    year: '2023',
    role: 'Product Designer',
    duration: '5 months',
    color: 'from-green-500/20 to-lime-500/20'
  },
  {
    id: 4,
    title: 'Learning Pathways',
    description: 'Personalized education platform using adaptive learning to create custom curriculum for each student.',
    fullDescription: 'Developed an AI-powered learning platform that adapts to each student\'s learning style, pace, and goals. The design focuses on motivation and engagement, with progress visualization, achievement systems, and collaborative learning spaces. Student completion rates improved by 65% compared to traditional online courses.',
    tags: ['EdTech', 'AI/ML', 'User Research'],
    year: '2023',
    role: 'UX Designer & Researcher',
    duration: '7 months',
    color: 'from-orange-500/20 to-amber-500/20'
  }
];

// Floating Skill Chip Component
function FloatingChip({ label, x, y, delay, gradient, hoverGradient }) {
  const [offset, setOffset] = useState({ x: 0, y: 0 });
  const [isClicked, setIsClicked] = useState(false);
  
  useEffect(() => {
    let animationId;
    const animate = () => {
      const time = Date.now() / 2500;
      setOffset({
        x: Math.sin(time + delay * 4) * 15,
        y: Math.cos(time + delay * 4) * 10
      });
      animationId = requestAnimationFrame(animate);
    };
    
    animationId = requestAnimationFrame(animate);
    return () => cancelAnimationFrame(animationId);
  }, [delay]);

  const handleClick = () => {
    setIsClicked(true);
    setTimeout(() => setIsClicked(false), 600);
  };

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.8 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.6, delay: delay + 0.5 }}
      className="absolute hidden md:block z-20"
      style={{ 
        left: x, 
        top: y,
        transform: `translate(${offset.x}px, ${offset.y}px)`
      }}
    >
      <motion.div 
        onClick={handleClick}
        className={`relative px-5 py-2.5 rounded-full backdrop-blur-md border border-white/10 text-sm font-medium text-white/90 shadow-xl cursor-pointer overflow-hidden bg-gradient-to-r ${gradient}`}
        whileHover={{ 
          scale: 1.1,
          boxShadow: '0 0 30px rgba(255,255,255,0.15)'
        }}
        whileTap={{ scale: 0.95 }}
        animate={isClicked ? {
          scale: [1, 1.2, 1],
          rotate: [0, -5, 5, 0],
        } : {}}
        transition={{ duration: 0.3 }}
      >
        {/* Shine effect on hover */}
        <motion.div 
          className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent -translate-x-full"
          whileHover={{ translateX: '200%' }}
          transition={{ duration: 0.6 }}
        />
        
        {/* Ripple effect on click */}
        <AnimatePresence>
          {isClicked && (
            <motion.div
              initial={{ scale: 0, opacity: 0.5 }}
              animate={{ scale: 4, opacity: 0 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.6 }}
              className="absolute inset-0 bg-white/30 rounded-full"
              style={{ transformOrigin: 'center' }}
            />
          )}
        </AnimatePresence>
        
        <span className="relative z-10">{label}</span>
      </motion.div>
    </motion.div>
  );
}

// Project Modal Component
function ProjectModal({ project, isOpen, onClose }) {
  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
    }
    return () => {
      document.body.style.overflow = 'unset';
    };
  }, [isOpen]);

  if (!project) return null;

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="fixed inset-0 bg-black/80 backdrop-blur-sm z-50"
            onClick={onClose}
          />
          
          {/* Modal */}
          <motion.div
            initial={{ opacity: 0, y: 50, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 50, scale: 0.95 }}
            transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
            className="fixed inset-4 md:inset-10 lg:inset-20 bg-card border border-border rounded-3xl z-50 overflow-hidden"
          >
            <div className="h-full overflow-y-auto">
              {/* Header gradient */}
              <div className={`h-40 md:h-56 bg-gradient-to-br ${project.color} relative`}>
                <button
                  onClick={onClose}
                  className="absolute top-4 right-4 p-2 rounded-full bg-background/20 backdrop-blur-sm hover:bg-background/40 transition-colors"
                >
                  <X className="w-5 h-5 text-white" />
                </button>
              </div>

              {/* Content */}
              <div className="p-6 md:p-10 lg:p-16 -mt-10">
                <div className="bg-card rounded-2xl p-6 md:p-10 border border-border/50">
                  <div className="flex flex-wrap gap-2 mb-4">
                    {project.tags.map((tag, i) => (
                      <span
                        key={i}
                        className="px-3 py-1 text-xs font-medium rounded-full bg-secondary text-secondary-foreground border border-border/50"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>

                  <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold mb-4">{project.title}</h2>
                  
                  <div className="flex flex-wrap gap-6 text-sm text-muted-foreground mb-8">
                    <div>
                      <span className="block text-foreground font-medium">Year</span>
                      {project.year}
                    </div>
                    <div>
                      <span className="block text-foreground font-medium">Role</span>
                      {project.role}
                    </div>
                    <div>
                      <span className="block text-foreground font-medium">Duration</span>
                      {project.duration}
                    </div>
                  </div>

                  <div className="prose prose-invert max-w-none">
                    <p className="text-lg text-muted-foreground leading-relaxed">
                      {project.fullDescription}
                    </p>
                  </div>

                  <div className="mt-10 pt-8 border-t border-border/50">
                    <a
                      href="#"
                      className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-foreground text-background font-medium hover:bg-foreground/90 transition-colors"
                    >
                      View Case Study
                      <ArrowUpRight className="w-4 h-4" />
                    </a>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}

// Stacking Project Card Component
function StackingProjectCard({ project, index, totalProjects }) {
  const [isHovered, setIsHovered] = useState(false);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const cardRef = useRef(null);
  
  const { scrollYProgress } = useScroll({
    target: cardRef,
    offset: ["start end", "start start"]
  });

  const scale = useTransform(scrollYProgress, [0, 1], [0.9, 1]);
  const opacity = useTransform(scrollYProgress, [0, 0.5], [0.3, 1]);
  
  // Calculate the stack offset based on index
  const stackOffset = (totalProjects - index - 1) * 8;

  return (
    <>
      <motion.div
        ref={cardRef}
        style={{ 
          scale, 
          opacity,
        }}
        onMouseEnter={() => setIsHovered(true)}
        onMouseLeave={() => setIsHovered(false)}
        onClick={() => setIsModalOpen(true)}
        className="sticky cursor-pointer mb-6"
        initial={{ y: 50 }}
        whileInView={{ y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5, delay: index * 0.1 }}
      >
        <div 
          className="sticky"
          style={{ 
            top: `${120 + index * 20}px`,
            zIndex: index + 1
          }}
        >
          <motion.div 
            className={`relative overflow-hidden rounded-3xl bg-gradient-to-br ${project.color} p-[1px]`}
            whileHover={{ scale: 1.01 }}
            transition={{ duration: 0.3 }}
          >
            <div className="bg-card rounded-[23px] p-8 md:p-10">
              <div className="flex justify-between items-start mb-6">
                <span className="text-sm text-muted-foreground font-mono">{project.year}</span>
                <motion.div
                  animate={{ rotate: isHovered ? 45 : 0, scale: isHovered ? 1.2 : 1 }}
                  transition={{ duration: 0.3 }}
                  className="p-2 rounded-full bg-secondary"
                >
                  <ArrowUpRight className="w-5 h-5 text-foreground" />
                </motion.div>
              </div>
              
              <h3 className="text-3xl md:text-4xl font-bold mb-4 text-foreground">
                {project.title}
              </h3>
              
              <p className="text-lg text-muted-foreground leading-relaxed mb-8 max-w-2xl">
                {project.description}
              </p>
              
              <div className="flex flex-wrap gap-2">
                {project.tags.map((tag, i) => (
                  <span
                    key={i}
                    className="px-4 py-2 text-sm font-medium rounded-full bg-secondary/80 text-secondary-foreground border border-border/50"
                  >
                    {tag}
                  </span>
                ))}
              </div>

              {/* Hover glow effect */}
              <motion.div 
                className="absolute inset-0 bg-gradient-to-t from-white/[0.03] to-transparent pointer-events-none rounded-[23px]"
                initial={{ opacity: 0 }}
                animate={{ opacity: isHovered ? 1 : 0 }}
                transition={{ duration: 0.3 }}
              />
            </div>
          </motion.div>
        </div>
      </motion.div>

      <ProjectModal 
        project={project} 
        isOpen={isModalOpen} 
        onClose={() => setIsModalOpen(false)} 
      />
    </>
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
      className={`fixed top-0 left-0 right-0 z-40 transition-all duration-300 ${scrolled ? 'bg-background/80 backdrop-blur-xl border-b border-border/50' : ''}`}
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

// Hero Section with Floating Chips
function HeroSection() {
  const { scrollY } = useScroll();
  const y = useTransform(scrollY, [0, 500], [0, 150]);
  const opacity = useTransform(scrollY, [0, 300], [1, 0]);

  return (
    <section className="min-h-screen flex flex-col justify-center items-center relative px-6 overflow-hidden">
      {/* Floating Skill Chips */}
      {skills.map((skill, index) => (
        <FloatingChip key={index} {...skill} />
      ))}

      <motion.div
        style={{ y, opacity }}
        className="max-w-4xl mx-auto text-center relative z-10"
      >
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, delay: 0.3 }}
          className="mb-6"
        >
          <span className="inline-block px-4 py-2 rounded-full text-sm font-medium bg-secondary border border-border/50 text-muted-foreground">
            UX Designer • Bangalore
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

        {/* Mobile skills display */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.8, delay: 0.9 }}
          className="flex flex-wrap justify-center gap-2 mt-8 md:hidden"
        >
          {skills.map((skill, i) => (
            <motion.span 
              key={i} 
              className={`px-4 py-2 rounded-full backdrop-blur-md border border-white/10 text-xs font-medium text-white/90 bg-gradient-to-r ${skill.gradient}`}
              whileTap={{ scale: 0.95 }}
            >
              {skill.label}
            </motion.span>
          ))}
        </motion.div>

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
          I'm Diya Karmakar, a data-driven UX designer passionate about creating products that feel natural and empowering.
        </motion.h2>

        <motion.div variants={fadeInUp} className="space-y-6 text-lg text-muted-foreground leading-relaxed">
          <p>
            With over 4+ years of experience spanning fintech, healthcare, and consumer products, I've learned that the best design is often invisible — it removes friction and helps people accomplish their goals effortlessly.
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
          className="mt-12 flex flex-wrap gap-3"
        >
          {['User Research', 'Product Strategy', 'Interaction Design', 'Design Systems', 'Prototyping', 'Data Analysis'].map((skill, i) => (
            <span key={i} className="px-4 py-2 rounded-lg bg-secondary border border-border/50 text-sm font-medium text-foreground">
              {skill}
            </span>
          ))}
        </motion.div>
      </motion.div>
    </section>
  );
}

// Work Section with Stacking Cards
function WorkSection() {
  return (
    <section id="work" className="py-32 px-6">
      <div className="max-w-4xl mx-auto">
        <motion.span
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-sm font-mono text-muted-foreground mb-6 block"
        >
          02 — Selected Work
        </motion.span>

        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-3xl md:text-4xl font-semibold mb-16"
        >
          Projects that made an impact
        </motion.h2>

        <div className="relative">
          {projects.map((project, index) => (
            <StackingProjectCard
              key={project.id}
              project={project}
              index={index}
              totalProjects={projects.length}
            />
          ))}
        </div>
      </div>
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
            href="mailto:diyakarmakar668@gmail.com"
            className="inline-flex items-center gap-3 text-2xl md:text-3xl font-medium text-foreground hover:text-muted-foreground transition-colors group"
          >
            hello@diyakarmakar.design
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
            { icon: Github, href: '#', label: 'GitHub' },
             { icon: X, href: '#', label: 'X' }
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
          © 2026 Diya Karmakar. Designed with intention.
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
