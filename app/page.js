'use client';

import { useState, useEffect, useRef } from 'react';
import CustomCursor from '../components/ui/CustomCursor';
import { motion, useScroll, useTransform, AnimatePresence } from 'framer-motion';
import { ArrowUpRight, Linkedin, Dribbble, Github, ChevronDown, X, Twitter, Instagram } from 'lucide-react';
import { Menu } from 'lucide-react';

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
  { label: 'Product Design',x: '15%', y: '25%', delay: 0, gradient: 'from-violet-500/30 to-purple-600/30', hoverGradient: 'from-violet-500/50 to-purple-600/50' },
  { label: 'UX Strategy', x: '70%', y: '20%', delay: 0.2, gradient: 'from-cyan-500/30 to-blue-600/30', hoverGradient: 'from-cyan-500/50 to-blue-600/50' },
  { label: 'AI Product Design', x: '20%', y: '65%', delay: 0.4, gradient: 'from-emerald-500/30 to-teal-600/30', hoverGradient: 'from-emerald-500/50 to-teal-600/50' },
  { label: 'Human-AI UX', x: '65%', y: '70%', delay: 0.6, gradient: 'from-rose-500/30 to-pink-600/30', hoverGradient: 'from-rose-500/50 to-pink-600/50' },
  { label: 'User Research', x: '8%', y: '50%', delay: 0.8, gradient: 'from-amber-500/30 to-orange-600/30', hoverGradient: 'from-amber-500/50 to-orange-600/50' },
  { label: 'Design + Code', x: '82%', y: '50%', delay: 1, gradient: 'from-indigo-500/30 to-violet-600/30', hoverGradient: 'from-indigo-500/50 to-violet-600/50' },
];

// Projects data
const projects = [
  {
    id: 1,
    title: 'Habitual — Personalized Commerce',
    description: 'Designed a personalized shopping experience to reduce drop-offs and improve product discovery',
    fullDescription: `Habitual is a concept eCommerce platform designed to rethink how people discover products in an age of overwhelming choice. Today’s users are constantly exposed to endless options, often leading to decision fatigue and time wasted searching for what actually fits their needs.

This project explores how personalization can shift the experience from searching to discovering. By leveraging behavioral signals such as past purchases, browsing patterns, and user interests, Habitual delivers curated product recommendations that feel intuitive and relevant.

The design focuses on creating a calm, frictionless experience removing clutter, simplifying decision-making, and guiding users toward meaningful choices without overwhelming them. Instead of forcing users to adapt to the platform, Habitual adapts to the user, making the experience feel effortless and human.

The outcome is a more intentional shopping journey that prioritizes clarity, reduces cognitive load, and allows users to focus on what matters beyond the screen. 
The system adapts in real-time based on user behavior, continuously refining recommendations to improve relevance.`,
    tags: ['Product Design', 'E-commerce', 'Personalization'],
    year: '2024',
    'problem': 'Users experienced decision fatigue due to overwhelming product choices and lack of personalized guidance.',
    role: 'Product & UX Designer',
    impact: 'Reduced decision fatigue and improved product discovery through personalized recommendations.',
    color: 'from-purple-500/20 to-pink-500/20',
    figmaLink: 'https://www.figma.com/design/UpFyn4ifRVSWnVH0WKpHEd/Habitual-Personal-Project-?node-id=0-1&p=f&t=AaE6RDRT2av6ASG9-0',
    image: '/projects/habitual.png',
  images: {
  wireframes: {
    src: '/projects/habitual-wireframes.png',
    caption: 'Explored multiple layout directions to simplify product discovery and reduce decision fatigue.'
  },
  designSystem: {
    src: '/projects/habitual-design-system.png',
    caption: 'Built a clean, scalable design system focused on consistency and minimal cognitive load.'
  },
  finalUI: {
    src: '/projects/habitual-ui.png',
    caption: 'Designed a personalized interface that adapts to user behavior, enabling effortless product discovery.'
  }
}
}
  },


  {
    id: 2,
    title: 'Fit Greens Deli — Experience Redesign',
    description: 'Enhancing a healthy food ordering experience with a focus on simplicity and delight.',
    fullDescription: `Fit Greens Deli is a health-focused food brand centered around fresh, vegan meals. This project focused on redesigning the digital ordering experience to better reflect the brand’s values — simplicity, freshness, and quality.

The challenge was to create a seamless journey from discovery to delivery while maintaining a strong emotional connection with the brand. The solution introduced a clean, intuitive interface, improved navigation, and a more engaging ordering flow.

The experience was designed to feel light, natural, and satisfying, mirroring the essence of the food itself. From browsing to checkout, every interaction reinforces clarity and ease.

This project was recognized with AIR 1 in a Visual Design Hiring Challenge, highlighting excellence in both aesthetics and usability.`,
    tags: ['Product Design', 'Food Tech', 'Visual Design', 'Brand Indentity Design'],
    year: '2023',
    'problem': 'Users faced friction in discovering and ordering meals due to a cluttered interface and lack of clear, intuitive flow.',
    role: 'Product Designer',
    impact: 'Delivered a refined user experience that improved usability and elevated brand perception.',
    color: 'from-green-500/20 to-lime-500/20',
    highlight: '🏆 AIR 1 — Visual Design Hiring Challenge',
    figmaLink: 'https://www.figma.com/design/DF3XrZGD4CV3EYDsBiotwD/Fit-Greens-Deli?node-id=619-87&t=NBEFVpzDyWaBK90U-1',
    image: '/projects/deli-Cover.png',
    images: {
  designSystem: {
    src: '/projects/deli-logo.png',
    caption: 'Created a fresh and minimal visual identity aligned with the brand’s focus on healthy, clean eating.'
  },
  finalUI: {
    src: '/projects/deli-ui.png',
    caption: 'Designed a simple and intuitive ordering flow to reduce friction and make healthy choices feel effortless.'
  }
}
}
  },

  {
  id: 3,
  type: 'case-study', // ⭐ important (we’ll use this)
  color: 'from-blue-500/20 to-cyan-500/20', 
  title: 'AquaFix — Service Engineer Experience',
  tagline: 'Enhancing field operations through better UX',

  year: '2023',
  role: 'UX Designer',
  'image': '/projects/case-cover.png',
  tags: ['Enterprise UX', 'Field Ops', 'Service Design'],

  problem: 'Service engineers faced inefficient workflows due to unclear task flows, poor scheduling, and lack of real-time visibility during field operations.',

  research: {
    market: 'Existing field service tools prioritize tracking over usability, often resulting in complex and inefficient workflows.',
    user: 'Service engineers reported delays in job execution, difficulty managing spare parts, and lack of clear communication with customers.'
  },

  insights: [
    'Inefficient job assignment and scheduling slowed down operations',
    'Poor visibility of spare parts inventory created delays',
    'Lack of seamless communication with customers',
    'No real-time location support for efficient routing'
  ],

  solution: 'An intuitive, mobile-first app designed to streamline field workflows — enabling efficient job management, inventory tracking, customer communication, and real-time routing.',

  designDecisions: [
    'Simplified task flows to reduce cognitive load',
    'Introduced clear job states and progress tracking',
    'Designed mobile-first for real-world field usage',
    'Reduced steps in critical workflows'
  ],

  'caseImage': '/projects/aqua.png',

  impact: 'Improved task completion speed, reduced confusion during field operations, and enhanced overall efficiency for service engineers.'
},
  {
    id: 4,
    title: 'EleganceTime — Luxury Watch Store',
    description: 'Crafting a premium e-commerce experience for high-end timepieces.',
    fullDescription: `EleganceTime is a luxury eCommerce platform designed to showcase and sell high-end watches through an immersive digital experience. The challenge was to balance aesthetics with usability while handling complex product exploration.

The design focuses on rich visuals, detailed product storytelling, and intuitive navigation. Advanced filtering and categorization help users easily explore a diverse collection, while maintaining a premium feel throughout the journey.

Special attention was given to trust and security, ensuring users feel confident when purchasing high-value items online. Performance and responsiveness were also optimized to deliver a seamless experience across devices.

The result is a refined shopping experience that blends elegance, clarity, and functionality.`,
    tags: ['E-commerce', 'Product Design', 'UX/UI'],
    year: '2023',
    'problem': 'Users struggled to confidently explore and purchase high-value watches due to overwhelming options and lack of clear product guidance.',
    role: 'Product Designer',
    impact: 'Created a premium, intuitive shopping experience that enhances trust and product exploration.',
    color: 'from-amber-500/20 to-orange-500/20',
    figmaLink: 'https://www.figma.com/file/QtN4yzDGeE0Kec9mkGSfPd/E-Commerce-Watch-Store?type=design&node-id=1%3A2&mode=design&t=fwVIRULq5bV2lyxN-1',
    image: '/projects/watch.png',
    images: {
  finalUI: {
    src: '/projects/elegance-ui.png',
    caption: 'Designed a premium browsing experience with rich visuals and intuitive navigation to build trust and simplify exploration of high-value products.'
  }
  },
//     {
//     id: 4,
//     title: 'Fluid — Mental Health Support',
//     description: 'Designing a safe, anonymous space for users to manage stress and connect during the pandemic.',
//     fullDescription: `Fluid is a mental health platform designed to support users dealing with stress, anxiety, and isolation during the pandemic. The goal was to create a safe, accessible space where users could express themselves freely and seek support without fear of judgment.

// The platform combines stress-reducing techniques with community-driven support. Users can share their thoughts anonymously, connect with others facing similar challenges, and access professional guidance when needed.

// The design prioritizes emotional comfort — using calm visuals, minimal interfaces, and intuitive flows to reduce cognitive and emotional load. Every interaction is designed to feel safe, private, and supportive.

// Fluid shifts the experience from passive consumption to active emotional support, helping users feel heard, understood, and less alone.`,
//     tags: ['UX Design', 'Mental Health', 'Community'],
//     year: '2022',
//     role: 'UX Designer',
//     impact: 'Created a safe, supportive digital environment that encourages emotional expression and connection.',
//     color: 'from-blue-500/20 to-cyan-500/20',
//     figmaLink: 'https://www.figma.com/file/pUqhGUloAghPb1661sng1b?embed_host=notion&kind=file&node-id=0%3A1&page-selector=0&viewer=1',
//     image: '/projects/habitual.png',

//   },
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
        x: Math.sin(time + delay * 4) * 6,
        y: Math.cos(time + delay * 4) * 4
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
          scale: 1.05,
          boxShadow: '0 0 20px rgba(255,255,255,0.08)'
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
                  </div>

                  <div className="prose prose-invert max-w-none">
                    <div className="space-y-6">
  <div>
    <h3 className="text-sm font-medium text-muted-foreground mb-2">Problem</h3>
    <p className="text-lg text-foreground">
                    {project.problem}
    </p>
  </div>

  <div>
    <h3 className="text-sm font-medium text-muted-foreground mb-2">Approach</h3>
    <p className="text-lg text-muted-foreground leading-relaxed">
      {project.fullDescription}
    </p>
  </div>
</div>
                      <div className="space-y-12 mt-10">

 {project.images?.wireframes && (
  <div>
    <h3>Wireframes</h3>
    <img src={project.images.wireframes.src} alt="Wireframes" />
    <p>{project.images.wireframes.caption}</p>
  </div>
)}

{project.images?.designSystem && (
  <div>
    <h3>Design System</h3>
    <img src={project.images.designSystem.src} alt="Design system" />
    <p>{project.images.designSystem.caption}</p>
  </div>
)}

{project.images?.finalUI && (
  <div>
    <h3>Final UI</h3>
    <img src={project.images.finalUI.src} alt="Final UI" />
    <p>{project.images.finalUI.caption}</p>
  </div>
)}
</div>
                  </div>
                  <div className="mt-8 p-6 rounded-2xl border border-border/50 bg-secondary/30">
                    <span className="block text-sm font-medium text-muted-foreground mb-2">
                        Impact
                    </span>
                  <p className="text-lg text-foreground leading-relaxed">
                      {project.impact}
                  </p>
                  </div>

                  <div className="mt-10 pt-8 border-t border-border/50">
                   <a
                      href={project.figmaLink}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-foreground text-background font-medium hover:bg-foreground/90 transition-colors"
                      >
                    Open in Figma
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
// case study modal
function CaseStudyModal({ project, isOpen, onClose }) {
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
  <div className="h-full overflow-y-auto p-6 md:p-10 lg:p-16 space-y-16">

  {/* HERO */}
  <div>
    <h2 className="text-4xl md:text-5xl font-bold mb-4">
      {project.title}
    </h2>
    <p className="text-lg text-muted-foreground">
      {project.tagline}
    </p>
  </div>

  {/* META */}
  <div className="flex gap-10 text-sm text-muted-foreground">
    <div>
      <span className="block text-foreground font-medium">Year</span>
      {project.year}
    </div>
    <div>
      <span className="block text-foreground font-medium">Role</span>
      {project.role}
    </div>
  </div>

  {/* PROBLEM */}
  <section>
    <h3 className="text-sm text-muted-foreground mb-2">01 — Problem</h3>
    <p className="text-lg">{project.problem}</p>
  </section>

  {/* RESEARCH */}
  <section>
    <h3 className="text-sm text-muted-foreground mb-4">02 — Research</h3>
    <div className="grid md:grid-cols-2 gap-6">
      <div className="p-4 border rounded-xl">
        <p className="text-xs mb-2">Market</p>
        <p className="text-sm">{project.research?.market}</p>
      </div>
      <div className="p-4 border rounded-xl">
        <p className="text-xs mb-2">User</p>
        <p className="text-sm">{project.research?.user}</p>
      </div>
    </div>
  </section>

  {/* INSIGHTS */}
  <section>
    <h3 className="text-sm text-muted-foreground mb-2">03 — Insights</h3>
    <ul className="list-disc pl-5 space-y-2">
      {project.insights?.map((i, idx) => (
        <li key={idx}>{i}</li>
      ))}
    </ul>
  </section>

  {/* SOLUTION */}
  <section>
    <h3 className="text-sm text-muted-foreground mb-2">04 — Solution</h3>
    <p>{project.solution}</p>
  </section>

  {/* DESIGN */}
  <section>
    <h3 className="text-sm text-muted-foreground mb-2">05 — Design Decisions</h3>
    <ul className="list-disc pl-5 space-y-2">
      {project.designDecisions?.map((d, i) => (
        <li key={i}>{d}</li>
      ))}
    </ul>
  </section>

  {/* SCREENS */}
  <section>
    <h3 className="text-sm text-muted-foreground mb-4">06 — UI Screens</h3>
<p className="text-muted-foreground mb-4">
  Designed for quick scanning and minimal interaction time in field conditions.
</p>
     {project.caseImage && (
    <div className="rounded-2xl overflow-hidden border border-border/50">
      <img
        src={project.caseImage}
        alt={`${project.title} screens`}
        className="w-full h-auto object-cover"
      />
    </div>
  )}
  </section>

  {/* IMPACT */}
  <section>
    <h3 className="text-sm text-muted-foreground mb-2">07 — Impact</h3>
    <p className="text-lg">{project.impact}</p>
  </section>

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

  {/* IMAGE HERE */}
  <div className="mb-6 overflow-hidden rounded-2xl border border-border/50">
    <img
      src={project.image}
      alt={project.title}
      className="w-full h-auto object-cover"
    />
  </div>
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

     {project.type === 'case-study' ? (
  <CaseStudyModal
    project={project}
    isOpen={isModalOpen}
    onClose={() => setIsModalOpen(false)}
  />
) : (
  <ProjectModal
    project={project}
    isOpen={isModalOpen}
    onClose={() => setIsModalOpen(false)}
  />
)}
    </>
  );
}

function Navigation() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <>
      <motion.nav
        initial={{ y: -20, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.6, delay: 0.2 }}
        className={`fixed top-0 left-0 right-0 z-40 transition-all duration-300 ${
          scrolled
            ? 'bg-background/80 backdrop-blur-xl border-b border-border/50'
            : ''
        }`}
      >
        <div className="max-w-6xl mx-auto px-6 py-5 flex justify-between items-center">
          
          {/* Logo */}
          <a href="#" className="text-lg font-semibold text-foreground">
            DK.
          </a>

          {/* Desktop Nav */}
          <div className="hidden md:flex items-center gap-6">
            <a href="#about" className="text-sm text-muted-foreground hover:text-foreground">
              About
            </a>
            <a href="#work" className="text-sm text-muted-foreground hover:text-foreground">
              Work
            </a>
            <a href="#contact" className="text-sm text-muted-foreground hover:text-foreground">
              Contact
            </a>

            <a
              href="https://calendly.com/diyakarmakar-uiux/introductory-call"
              target="_blank"
              rel="noopener noreferrer"
              className="ml-2 px-4 py-2 rounded-full bg-foreground text-background text-sm font-medium hover:bg-foreground/90"
            >
              Schedule a call
            </a>
          </div>

          {/* Mobile Hamburger */}
          <button
            onClick={() => setMenuOpen(!menuOpen)}
            className="md:hidden p-2 rounded-lg bg-secondary border border-border/50"
          >
            {menuOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
      </motion.nav>

      {/* Mobile Menu */}
      <AnimatePresence>
  {menuOpen && (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 z-50 bg-background/95 backdrop-blur-xl p-8 flex flex-col justify-between"
    >
      {/* Close */}
      <button
        onClick={() => setMenuOpen(false)}
        className="absolute top-6 right-6"
      >
        <X size={24} />
      </button>

      {/* Links */}
      <motion.div
        initial="hidden"
        animate="show"
        variants={{
          hidden: {},
          show: { transition: { staggerChildren: 0.1 } }
        }}
        className="flex flex-col gap-8 text-3xl font-semibold mt-20"
      >
        {["About", "Work", "Contact"].map((item) => (
          <motion.a
            key={item}
            href={`#${item.toLowerCase()}`}
            onClick={() => setMenuOpen(false)}
            variants={{
              hidden: { opacity: 0, y: 20 },
              show: { opacity: 1, y: 0 }
            }}
          >
            {item}
          </motion.a>
        ))}
      </motion.div>

      {/* CTA */}
      <a
        href="https://calendly.com/diyakarmakar-uiux/introductory-call"
        target="_blank"
        className="px-6 py-4 rounded-full bg-foreground text-background text-center text-lg font-medium"
      >
        Schedule a call
      </a>
    </motion.div>
  )}
</AnimatePresence>
    </>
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
  <span className="text-gradient">
  I design & ship
</span>
<br />
<span className="text-foreground">
  high-impact digital products
</span>
</motion.h1>
    <motion.p
  initial={{ opacity: 0, y: 20 }}
  animate={{ opacity: 1, y: 0 }}
  transition={{ duration: 0.8, delay: 0.7 }}
  className="mt-6 text-xl text-muted-foreground max-w-2xl mx-auto leading-relaxed"
>
  I help startups turn ideas into scalable products, combining UX, AI workflows, and rapid execution.
</motion.p>

{/* Proof */}
<motion.div
  initial={{ opacity: 0 }}
  animate={{ opacity: 1 }}
  transition={{ delay: 1.1 }}
  className="mt-4 text-sm text-muted-foreground"
>
  4+ years experience • 10+ products shipped
</motion.div>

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
          02 — About
        </motion.span>

        <motion.h2
          variants={fadeInUp}
          className="text-3xl md:text-4xl font-semibold mb-8 leading-relaxed"
        >
          I'm Diya Karmakar, a data-driven UX designer passionate about creating products that feel natural and empowering.
        </motion.h2>

        <motion.div variants={fadeInUp} className="space-y-6 text-lg text-muted-foreground leading-relaxed">
          <p>
            With over 4+ years of experience spanning fintech, healthcare, and consumer products, I've learned that the best design is often invisible, it removes friction and helps people accomplish their goals effortlessly.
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
          {[ 'AI-Driven Product Design',
  'UX Strategy',
  'Behavioral UX',
  'Product Thinking',
  'Design Systems',
  'Advanced Prototyping',
  'Frontend Development',
  'Human-AI Interaction',
  'Prompt Design',
  'No-Code / Low-Code (Framer, Webflow)',
  'Mobile UX',
  'Web Design'].map((skill, i) => (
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
          01 — Selected Work
        </motion.span>

        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-3xl md:text-4xl font-semibold mb-16"
        >
          Featured Projects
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
function ProcessSection() {
  return (
    <section className="py-32 px-6">
      <div className="max-w-4xl mx-auto">
        <span className="text-sm font-mono text-muted-foreground mb-6 block">
          03 — How I Work
        </span>

        <h2 className="text-3xl md:text-4xl font-semibold mb-12">
          Simple, fast, and outcome-driven
        </h2>

        <div className="space-y-8 text-lg text-muted-foreground">
          <p>1. Understand your product, users, and goals</p>
          <p>2. Define UX strategy aligned with business outcomes</p>
          <p>3. Rapid design & iteration in Figma</p>
          <p>4. Handoff or build with dev support</p>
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
          Let’s build something impactful
        </motion.h2>

        <motion.p
          variants={fadeInUp}
          className="text-xl text-muted-foreground mb-12 max-w-xl mx-auto"
        >
          Have an idea or product in mind? Let’s turn it into something real. 
        </motion.p>

        <motion.div variants={fadeInUp} className="mb-16">
          <a
            href="mailto:diyakarmakar.uiux@gmail.com"
            className="inline-flex items-center gap-3 text-2xl md:text-3xl font-medium text-foreground hover:text-muted-foreground transition-colors group"
          >
            diyakarmakar.uiux@gmail.com
            <ArrowUpRight className="w-6 h-6 group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
          </a>
        </motion.div>

        <motion.div
          variants={fadeInUp}
          className="flex justify-center gap-6"
        >
          {[
            { icon: Linkedin, href: 'https://www.linkedin.com/in/diya-karmakar/', label: 'LinkedIn' },
            { icon: Dribbble, href: 'https://dribbble.com/Diya_Karmakar', label: 'Dribbble' },
            { icon: Github, href: 'https://github.com/diyakarmakar779', label: 'GitHub' },
             { icon: Twitter, href: 'https://x.com/diya_karmakar_', label: 'Twitter' },
            { icon: Instagram, href: 'https://www.instagram.com/_diyakarmakar_/', label: 'Instagram' }
          ].map(({ icon: Icon, href, label }) => (
            <a
              key={label}
              href={href}
              target="_blank"
              rel="noopener noreferrer"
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
        <p className="text-sm text-muted-foreground flex items-center gap-2 hover:text-foreground transition-colors">
  <span className="relative flex h-2.5 w-2.5">
    <span className="animate-[ping_2s_infinite] absolute inline-flex h-full w-full rounded-full bg-green-400 opacity-75"></span>
    <span className="relative inline-flex rounded-full h-2 w-2 bg-green-500 shadow-[0_0_10px_rgba(34,197,94,0.6)]"></span>
  </span>
  Open to new opportunities
</p>
      </div>
    </footer>
  );
}

// Main App
export default function App() {
  return (
    <main className="relative">
    <CustomCursor />
      <Navigation />
      <HeroSection />
    <WorkSection />
      <AboutSection />
      
      <ContactSection />
      <Footer />
    </main>
  );
} 
