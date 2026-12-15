'use client';

import { useState, useEffect } from 'react';
import CustomCursor from '../components/ui/CustomCursor';
import { motion, useScroll, useTransform, AnimatePresence } from 'framer-motion';
import { ArrowUpRight, Linkedin, Dribbble, Github, ChevronDown, X, Twitter, Instagram, Menu } from 'lucide-react';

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
  { label: 'Product Design', x: '15%', y: '25%', delay: 0, gradient: 'from-violet-500/30 to-purple-600/30', hoverGradient: 'from-violet-500/50 to-purple-600/50' },
  { label: 'UX Strategy', x: '70%', y: '20%', delay: 0.2, gradient: 'from-cyan-500/30 to-blue-600/30', hoverGradient: 'from-cyan-500/50 to-blue-600/50' },
  { label: 'AI Product Design', x: '20%', y: '65%', delay: 0.4, gradient: 'from-emerald-500/30 to-teal-600/30', hoverGradient: 'from-emerald-500/50 to-teal-600/50' },
  { label: 'Human-AI UX', x: '65%', y: '70%', delay: 0.6, gradient: 'from-rose-500/30 to-pink-600/30', hoverGradient: 'from-rose-500/50 to-pink-600/50' },
  { label: 'User Research', x: '8%', y: '50%', delay: 0.8, gradient: 'from-amber-500/30 to-orange-600/30', hoverGradient: 'from-amber-500/50 to-orange-600/50' },
  { label: 'Design + Code', x: '82%', y: '50%', delay: 1, gradient: 'from-indigo-500/30 to-violet-600/30', hoverGradient: 'from-indigo-500/50 to-violet-600/50' },
];

// Projects data
const projects = [
  {
    id: 100,
    type: 'case-study',
    title: 'Klick — AI Networking Agent',
    tagline: 'A 0-to-1 AI product built in 7 days at Google’s AI Build Cup hackathon',
    year: '2026',
    role: 'Product Designer & Co-builder',
    tags: ['AI Product Design', '0-to-1', 'Human-AI UX'],
    color: 'from-fuchsia-500/20 to-indigo-500/20',
    problem: 'At networking-heavy events, attendees struggle to figure out who to meet, why it matters, and how to follow up — the context of every good conversation gets lost the moment the event ends.',
    insights: [
      'People don’t need more contacts — they need to remember why a contact mattered',
      'A voice note right after a conversation captures far more than a business card ever could',
      'For an AI tool to be trusted at an event, people need to see what it’s doing with their data, not just what it outputs'
    ],
    solution: 'Klick turns a quick voice note into memory, helps attendees figure out who to meet and why, drafts follow-ups automatically, and offers an in-event AI chat for live recall — all built end-to-end on Google Cloud in 7 days by a 2-person team.',
    designDecisions: [
      'Designed a privacy-first architecture — rules as code, one API gateway, least-data retention — so the product could be trusted with real conversations',
      'Designed how AI output is checked and validated before it reaches the user, with a fallback ranking so a bad suggestion never looks authoritative',
      'Prioritized a 7-day build timeline: scoped the UX to what could ship, tested, and still feel considered'
    ],
    impact: 'Shipped with 50/50 privacy tests passing and 100/100 Lighthouse accessibility, at $0–$13/month to run as a prototype.',
  },
  {
    id: 101,
    type: 'case-study',
    title: 'Durolt — Design System Redesign',
    tagline: 'A new design language across Durolt’s app, kiosk, web app and PWA, deployed for a B2B hardware product live across hostel chains and travel stations',
    year: '2026',
    role: 'UX Consultant',
    tags: ['Design Systems', 'Enterprise UX', 'B2B', '0-to-1'],
    color: 'from-sky-500/20 to-emerald-500/20',
    problem: 'As the sole design consultant across a 5-month engagement, I was brought in to redesign Durolt’s product experience end-to-end — the app, the physical kiosk, the web app, and the PWA — under one consistent, modern design language, replacing a fragmented, inconsistent look across surfaces. Within that, one concrete problem stood out on the live kiosk network: lockers were getting stuck marked "unavailable" after use because the release step in the flow was unclear, directly costing the business rental revenue.',
    insights: [
      'A multi-surface B2B product (app, kiosk, web, PWA) needs one design language, or every surface ends up solving the same problems differently',
      'Users weren’t failing to release lockers out of carelessness — the flow gave them no clear signal that release was even a required step',
      'As the sole design consultant, every system-level and interaction decision had to be defended directly to founders with reasoning, not just visuals'
    ],
    solution: 'Defined and shipped a new design system and visual language used consistently across all four surfaces — app, kiosk, web app, and PWA — replacing the old look with a unified one built for both a touchscreen kiosk and standard web/mobile contexts. Within that system, redesigned the locker release flow end-to-end to make it unambiguous, as one of several 0-to-1 products shipped for the client over the engagement.',
    designDecisions: [
      'Built one design system — components, patterns, and visual language — meant to hold up on a touchscreen kiosk as well as on web and mobile',
      'Worked directly with founders and stakeholders on both system-level and flow-level decisions, with no other designer on the account',
      'Made the locker release step the center of its flow rather than an easy-to-miss secondary action',
      'Designed for a live, physical deployment where a UX mistake has an immediate real-world cost, not just a bad session metric'
    ],
    impact: 'Shipped a unified design language across Durolt’s app, kiosk, web app, and PWA, replacing a fragmented, surface-by-surface look. On the kiosk specifically, fixed a revenue-leaking locker release flow across a deployment live in 50+ cities.',
  },
  {
    id: 1,
    title: 'Habitual — Personalized Commerce',
    description: 'Designed a personalized shopping experience to reduce drop-offs and improve product discovery',
    fullDescription: `Habitual is a concept eCommerce platform designed to rethink how people discover products in an age of overwhelming choice. The system adapts in real-time based on user behavior, continuously refining recommendations to improve relevance.`,
    tags: ['Product Design', 'E-commerce', 'Personalization'],
    year: '2024',
    problem: 'Users experienced decision fatigue due to overwhelming product choices and lack of personalized guidance.',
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
  },
  {
    id: 2,
    type: 'case-study',
    title: 'AquaFix — Service Engineer Experience',
    tagline: 'Enhancing field operations through better UX',
    year: '2023',
    role: 'UX Designer',
    image: '/projects/case-cover.png',
    tags: ['Enterprise UX', 'Field Ops', 'Service Design'],
    color: 'from-blue-500/20 to-cyan-500/20',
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
    caseImage: '/projects/aqua.png',
    impact: 'Improved task completion speed, reduced confusion during field operations, and enhanced overall efficiency for service engineers.'
  },
  {
    id: 3,
    title: 'Fit Greens Deli — Experience Redesign',
    description: 'Enhancing a healthy food ordering experience with a focus on simplicity and delight.',
    fullDescription: `Fit Greens Deli is a health-focused food brand centered around fresh, vegan meals. This project was recognized with AIR 1 in a Visual Design Hiring Challenge.`,
    tags: ['Product Design', 'Food Tech', 'Visual Design', 'Brand Identity Design'],
    year: '2023',
    problem: 'Users faced friction in discovering and ordering meals due to a cluttered interface and lack of clear, intuitive flow.',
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
  },
  
  {
    id: 4,
    title: 'EleganceTime — Luxury Watch Store',
    description: 'Crafting a premium e-commerce experience for high-end timepieces.',
    fullDescription: `EleganceTime is a luxury eCommerce platform designed to showcase and sell high-end watches. The result is a refined shopping experience that blends elegance, clarity, and functionality.`,
    tags: ['E-commerce', 'Product Design', 'UX/UI'],
    year: '2023',
    problem: 'Users struggled to confidently explore and purchase high-value watches due to overwhelming options and lack of clear product guidance.',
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
    }
  }
];

const dribbbleShots = [
  {
    id: 1,
    title: 'Habitual',
    type: 'image',
    src: '/projects/habitual-shot.webp',
    link: 'https://dribbble.com/shots/22541351-Habitual-An-E-commerce-Shop'
  },
  {
    id: 2,
    title: 'Settings Page',
     type: 'image',
    src: '/projects/settings-shot.webp',
    link: 'https://dribbble.com/shots/22576471-Settings-Page'
  },
  {
    id: 3,
    title: 'Job Portal',
     type: 'image',
    src: '/projects/job-shot.webp',
    link: 'https://dribbble.com/shots/17178415-Job-Portal-dark-mode'
  },
  {
    id: 4,
    title: 'Direct Message',
     type: 'image',
    src: '/projects/direct-message-shot.webp',
    link: 'https://dribbble.com/shots/22627337-Direct-Message'
  },
  {
    id: 5,
    title: 'Social Share - Plant store App',
     type: 'image',
    src: '/projects/plant-shot.webp',
    link: 'https://dribbble.com/shots/22550269-Social-Share'
  },
];

function DribbbleCard({ shot }) {
  const [mediaError, setMediaError] = useState(false);

  return (
    <a
      href={shot.link}
      target="_blank"
      rel="noopener noreferrer"
      className="group shrink-0 w-[320px] md:w-[420px] lg:w-[460px]"
    >
      <motion.div
        whileHover={{ y: -6, scale: 1.02 }}
        transition={{ duration: 0.25 }}
        className="rounded-3xl overflow-hidden border border-border/50 bg-card"
      >
        <div className="aspect-[16/9] overflow-hidden bg-secondary/20 relative">
          {!mediaError ? (
            shot.type === 'video' ? (
              <video
                src={shot.src}
                poster={shot.poster || undefined}
                autoPlay
                muted
                loop
                playsInline
                preload="metadata"
                className="w-full h-full object-cover"
                onError={() => setMediaError(true)}
              >
                Your browser does not support the video tag.
              </video>
            ) : (
              <img
                src={shot.src}
                alt={shot.title}
                className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                onError={() => setMediaError(true)}
              />
            )
          ) : (
            <div className="w-full h-full flex items-center justify-center text-sm text-muted-foreground">
              Preview unavailable
            </div>
          )}

          {shot.type === 'video' && !mediaError && (
            <div className="absolute top-3 left-3 px-2 py-1 rounded-full bg-black/60 text-white text-[11px] font-medium">
              Video
            </div>
          )}
        </div>

        <div className="px-4 py-4">
          <p className="text-sm text-foreground font-medium">
            {shot.title}
          </p>
        </div>
      </motion.div>
    </a>
  );
}

// Floating Skill Chip Component
function FloatingChip({ label, x, y, delay, gradient }) {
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
        <motion.div
          className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent -translate-x-full"
          whileHover={{ translateX: '200%' }}
          transition={{ duration: 0.6 }}
        />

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

// Reusable image section for project modal
function ProjectImageSection({ title, image }) {
  if (!image?.src) return null;

  return (
    <section className="space-y-4">
      <h3 className="text-lg font-semibold text-foreground">
        {title}
      </h3>

      <div className="rounded-2xl overflow-hidden border border-border/50 bg-secondary/20">
        <img
          src={image.src}
          alt={title}
          className="w-full h-auto object-cover"
          onError={(e) => {
            e.currentTarget.style.display = 'none';
          }}
        />
      </div>

      {image.caption && (
        <p className="text-sm text-muted-foreground max-w-2xl">
          {image.caption}
        </p>
      )}
    </section>
  );
}
function VisualExplorationsSection() {
  const [isPaused, setIsPaused] = useState(false);
  const duplicatedShots = [...dribbbleShots, ...dribbbleShots];

  return (
    <section className="py-32 overflow-hidden">
      <div className="max-w-6xl mx-auto px-6 mb-10">
        <motion.span
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-sm font-mono text-muted-foreground mb-6 block"
        >
          02 — Visual Explorations
        </motion.span>

        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-3xl md:text-4xl font-semibold"
        >
          A stream of interface explorations from Dribbble
        </motion.h2>
      </div>

      <div
        className="relative"
        onMouseEnter={() => setIsPaused(true)}
        onMouseLeave={() => setIsPaused(false)}
      >
        <motion.div
          className="flex gap-6 w-max px-6"
          animate={isPaused ? { x: undefined } : { x: ['0%', '-50%'] }}
          transition={
            isPaused
              ? { duration: 0 }
              : {
                  x: {
                    repeat: Infinity,
                    repeatType: 'loop',
                    duration: 28,
                    ease: 'linear'
                  }
                }
          }
        >
          {duplicatedShots.map((shot, index) => (
            <DribbbleCard
              key={`${shot.id}-${index}`}
              shot={shot}
            />
          ))}
        </motion.div>

        <div className="pointer-events-none absolute inset-y-0 left-0 w-24 bg-gradient-to-r from-background to-transparent z-10" />
        <div className="pointer-events-none absolute inset-y-0 right-0 w-24 bg-gradient-to-l from-background to-transparent z-10" />
      </div>
    </section>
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
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="fixed inset-0 bg-black/80 backdrop-blur-sm z-50"
            onClick={onClose}
          />

          <motion.div
            initial={{ opacity: 0, y: 50, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 50, scale: 0.95 }}
            transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
            className="fixed inset-4 md:inset-10 lg:inset-20 bg-card border border-border rounded-3xl z-50 overflow-hidden"
          >
            <div className="h-full overflow-y-auto">
              <div className={`h-40 md:h-56 bg-gradient-to-br ${project.color} relative`}>
                <button
                  onClick={onClose}
                  className="absolute top-4 right-4 p-2 rounded-full bg-background/20 backdrop-blur-sm hover:bg-background/40 transition-colors"
                >
                  <X className="w-5 h-5 text-white" />
                </button>
              </div>

              <div className="p-6 md:p-10 lg:p-16 -mt-10">
                <div className="bg-card rounded-2xl p-6 md:p-10 border border-border/50">
                  <div className="flex flex-wrap gap-2 mb-4">
                    {project.tags?.map((tag, i) => (
                      <span
                        key={i}
                        className="px-3 py-1 text-xs font-medium rounded-full bg-secondary text-secondary-foreground border border-border/50"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>

                  <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold mb-4">
                    {project.title || 'Untitled Project'}
                  </h2>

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

                  <div className="max-w-none">
                    <div className="space-y-6">
                      {project.problem && (
                        <div>
                          <h3 className="text-sm font-medium text-muted-foreground mb-2">Problem</h3>
                          <p className="text-lg text-foreground">
                            {project.problem}
                          </p>
                        </div>
                      )}

                      {project.fullDescription && (
                        <div>
                          <h3 className="text-sm font-medium text-muted-foreground mb-2">Approach</h3>
                          <p className="text-lg text-muted-foreground leading-relaxed">
                            {project.fullDescription}
                          </p>
                        </div>
                      )}
                    </div>

                    <div className="mt-12 space-y-12">
                      <ProjectImageSection
                        title="Wireframes"
                        image={project.images?.wireframes}
                      />

                      <ProjectImageSection
                        title="Design System"
                        image={project.images?.designSystem}
                      />

                      <ProjectImageSection
                        title="Final UI"
                        image={project.images?.finalUI}
                      />
                    </div>
                  </div>

                  {project.impact && (
                    <div className="mt-8 p-6 rounded-2xl border border-border/50 bg-secondary/30">
                      <span className="block text-sm font-medium text-muted-foreground mb-2">
                        Impact
                      </span>
                      <p className="text-lg text-foreground leading-relaxed">
                        {project.impact}
                      </p>
                    </div>
                  )}

                  {project.figmaLink && (
                    <div className="mt-10 pt-8 border-t border-border/50">
                      <a
                        href={project.figmaLink}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-foreground text-background font-medium hover:bg-foreground/90 transition-colors"
                      >
                        Detailed case study
                        <ArrowUpRight className="w-4 h-4" />
                      </a>
                    </div>
                  )}
                </div>
              </div>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}

// Case study modal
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
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="fixed inset-0 bg-black/80 backdrop-blur-sm z-50"
            onClick={onClose}
          />

          <motion.div
            initial={{ opacity: 0, y: 50, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 50, scale: 0.95 }}
            transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
            className="fixed inset-4 md:inset-10 lg:inset-20 bg-card border border-border rounded-3xl z-50 overflow-hidden"
          >
            <div className="h-full overflow-y-auto p-6 md:p-10 lg:p-16 space-y-16">
              <div>
                <h2 className="text-4xl md:text-5xl font-bold mb-4">
                  {project.title}
                </h2>
                <p className="text-lg text-muted-foreground">
                  {project.tagline}
                </p>
              </div>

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

              {(() => {
                // Only count steps that actually have content, so a project with no
                // research data (or no UI screens) doesn't leave a numbered gap or an
                // empty-looking section.
                const hasResearch = project.research?.market || project.research?.user;
                const hasScreens = Boolean(project.caseImage);
                let step = 0;
                const n = () => String(++step).padStart(2, '0');
                return (
                  <>
                    <section>
                      <h3 className="text-sm text-muted-foreground mb-2">{n()} — Problem</h3>
                      <p className="text-lg">{project.problem}</p>
                    </section>

                    {hasResearch && (
                      <section>
                        <h3 className="text-sm text-muted-foreground mb-4">{n()} — Research</h3>
                        <div className="grid md:grid-cols-2 gap-6">
                          {project.research?.market && (
                            <div className="p-4 border rounded-xl">
                              <p className="text-xs mb-2">Market</p>
                              <p className="text-sm">{project.research.market}</p>
                            </div>
                          )}
                          {project.research?.user && (
                            <div className="p-4 border rounded-xl">
                              <p className="text-xs mb-2">User</p>
                              <p className="text-sm">{project.research.user}</p>
                            </div>
                          )}
                        </div>
                      </section>
                    )}

                    <section>
                      <h3 className="text-sm text-muted-foreground mb-2">{n()} — Insights</h3>
                      <ul className="list-disc pl-5 space-y-2">
                        {project.insights?.map((i, idx) => (
                          <li key={idx}>{i}</li>
                        ))}
                      </ul>
                    </section>

                    <section>
                      <h3 className="text-sm text-muted-foreground mb-2">{n()} — Solution</h3>
                      <p>{project.solution}</p>
                    </section>

                    <section>
                      <h3 className="text-sm text-muted-foreground mb-2">{n()} — Design Decisions</h3>
                      <ul className="list-disc pl-5 space-y-2">
                        {project.designDecisions?.map((d, i) => (
                          <li key={i}>{d}</li>
                        ))}
                      </ul>
                    </section>

                    {hasScreens && (
                      <section>
                        <h3 className="text-sm text-muted-foreground mb-4">{n()} — UI Screens</h3>
                        <p className="text-muted-foreground mb-4">
                          Designed for quick scanning and minimal interaction time in field conditions.
                        </p>
                        <div className="rounded-2xl overflow-hidden border border-border/50">
                          <img
                            src={project.caseImage}
                            alt={`${project.title} screens`}
                            className="w-full h-auto object-cover"
                            onError={(e) => {
                              e.currentTarget.style.display = 'none';
                            }}
                          />
                        </div>
                      </section>
                    )}

                    <section>
                      <h3 className="text-sm text-muted-foreground mb-2">{n()} — Impact</h3>
                      <p className="text-lg">{project.impact}</p>
                    </section>
                  </>
                );
              })()}
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}

// Flat list row for the Work section — one row per project, no stacked cards
function ProjectListRow({ project, index }) {
  const [isModalOpen, setIsModalOpen] = useState(false);

  return (
    <>
      <motion.button
        onClick={() => setIsModalOpen(true)}
        initial={{ opacity: 0, y: 10 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: '-60px' }}
        transition={{ duration: 0.4, delay: Math.min(index * 0.04, 0.2) }}
        className="group flex w-full flex-col gap-1 border-b border-border/50 py-7 text-left first:border-t sm:flex-row sm:items-baseline sm:gap-6"
      >
        <span className="text-base text-muted-foreground font-mono sm:w-16 sm:shrink-0">
          {project.year}
        </span>

        <span className="flex-1">
          <span className="text-2xl font-bold text-foreground transition-colors group-hover:text-primary sm:text-3xl">
            {project.title}
          </span>
          <span className="mt-1 block max-w-xl text-base text-muted-foreground">
            {project.tagline || project.description}
          </span>
        </span>

        <span className="hidden shrink-0 text-sm text-muted-foreground sm:block">
          {project.tags?.[0]}
        </span>

        <motion.span
          className="hidden shrink-0 rounded-full bg-secondary p-2 sm:block"
          whileHover={{ rotate: 45 }}
        >
          <ArrowUpRight className="w-4 h-4 text-foreground" />
        </motion.span>
      </motion.button>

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
          scrolled ? 'bg-background/80 backdrop-blur-xl border-b border-border/50' : ''
        }`}
      >
        <div className="max-w-6xl mx-auto px-6 py-5 flex justify-between items-center">
          <a href="#" className="text-lg font-semibold text-foreground">
            DK.
          </a>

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

          <button
            onClick={() => setMenuOpen(!menuOpen)}
            className="md:hidden p-2 rounded-lg bg-secondary border border-border/50"
          >
            {menuOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
      </motion.nav>

      <AnimatePresence>
        {menuOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 bg-background/95 backdrop-blur-xl p-8 flex flex-col justify-between"
          >
            <button
              onClick={() => setMenuOpen(false)}
              className="absolute top-6 right-6"
            >
              <X size={24} />
            </button>

            <motion.div
              initial="hidden"
              animate="show"
              variants={{
                hidden: {},
                show: { transition: { staggerChildren: 0.1 } }
              }}
              className="flex flex-col gap-8 text-3xl font-semibold mt-20"
            >
              {['About', 'Work', 'Contact'].map((item) => (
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

            <a
              href="https://calendly.com/diyakarmakar-uiux/introductory-call"
              target="_blank"
              rel="noopener noreferrer"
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
          <span className="text-gradient">I design & ship</span>
          <br />
          <span className="text-foreground">high-impact digital products</span>
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.7 }}
          className="mt-6 text-xl text-muted-foreground max-w-2xl mx-auto leading-relaxed"
        >
          I help startups turn ideas into scalable products, combining UX, AI workflows, and rapid execution.
        </motion.p>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.1 }}
          className="mt-4 text-sm text-muted-foreground"
        >
          4+ years experience • 10+ products shipped
        </motion.div>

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

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.5 }}
        className="absolute bottom-10 left-1/2 -translate-x-1/2"
      >
        <motion.div
          animate={{ y: [0, 10, 0] }}
          transition={{ duration: 2, repeat: Infinity, ease: 'easeInOut' }}
        >
          <ChevronDown className="w-6 h-6 text-muted-foreground" />
        </motion.div>
      </motion.div>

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
        viewport={{ once: true, margin: '-100px' }}
        variants={staggerContainer}
        className="max-w-4xl mx-auto"
      >
        <motion.span
          variants={fadeInUp}
          className="text-sm font-mono text-muted-foreground mb-6 block"
        >
          03 — About
        </motion.span>

        <motion.h2
          variants={fadeInUp}
          className="text-3xl md:text-4xl font-semibold mb-8 leading-relaxed"
        >
          I&apos;m Diya Karmakar, a data-driven UX designer passionate about creating products that feel natural and empowering.
        </motion.h2>

        <motion.div variants={fadeInUp} className="space-y-6 text-lg text-muted-foreground leading-relaxed">
          <p>
            My path into design didn&apos;t start in a design team — it started in engineering. I build AI/LLM-orchestration systems by day, which means I design products the same way I build them: grounded in how the system actually works, not just how it looks.
          </p>
          <p>
            That shows up in the work — a 0-to-1 AI agent built end-to-end in 7 days, a live B2B kiosk product where a UX fix translated directly into recovered revenue, and hackathon wins judged on working systems, not mockups. I care about research-driven design and iteration, but I also care about whether a thing actually ships and holds up in the real world.
          </p>
          <p className="text-foreground/80">
            When I&apos;m not designing, I&apos;m traveling and exploring new perspectives. There&apos;s something about experiencing different cultures and ways of life that continually refreshes my approach to design.
          </p>
        </motion.div>

        <motion.div
          variants={fadeInUp}
          className="mt-12 flex flex-wrap gap-3"
        >
          {[
            'AI-Driven Product Design',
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
            'Web Design'
          ].map((skill, i) => (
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
            <ProjectListRow
              key={project.id}
              project={project}
              index={index}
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
        viewport={{ once: true, margin: '-100px' }}
        variants={staggerContainer}
        className="max-w-4xl mx-auto text-center"
      >
        <motion.span
          variants={fadeInUp}
          className="text-sm font-mono text-muted-foreground mb-6 block"
        >
          04 — Contact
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
    <VisualExplorationsSection />
      <AboutSection />
      <ContactSection />
      <Footer />
    </main>
  );
}
