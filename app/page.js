'use client';

import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowUpRight, X, Menu } from 'lucide-react';

// Animation variants
const fadeInUp = {
  initial: { opacity: 0, y: 16 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.5, ease: [0.22, 1, 0.36, 1] }
};

const staggerContainer = {
  animate: {
    transition: {
      staggerChildren: 0.06
    }
  }
};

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
    title: 'Durolt — Smart Locker & Kiosk UX',
    tagline: 'UX consulting for a B2B kiosk/locker product deployed across hostel chains and travel stations',
    year: '2026',
    role: 'UX Consultant',
    tags: ['Enterprise UX', 'B2B', '0-to-1'],
    color: 'from-sky-500/20 to-emerald-500/20',
    problem: 'Lockers across a live, nationwide kiosk network were getting stuck marked "unavailable" after use, because the release step in the flow was unclear — directly costing the business rental revenue.',
    insights: [
      'Users weren’t failing to release lockers out of carelessness — the flow gave them no clear signal that release was even a required step',
      'A B2B hardware product’s UX problems show up as business metrics, not just usability complaints',
      'As the sole design consultant, decisions had to be defended directly to founders with reasoning, not just visuals'
    ],
    solution: 'Redesigned the release flow end-to-end to make it unambiguous, as part of an ongoing engagement designing multiple 0-to-1 products for the client over a 5-month tenure.',
    designDecisions: [
      'Worked directly with founders and stakeholders on product and interaction decisions, with no other designer on the account',
      'Made the release step the center of the flow rather than an easy-to-miss secondary action',
      'Designed for a live, physical deployment where a UX mistake has an immediate real-world cost, not just a bad session metric'
    ],
    impact: 'Fixed a revenue-leaking flow across a deployment live in 50+ cities.',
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
        whileHover={{ y: -4 }}
        transition={{ duration: 0.25 }}
        className="rounded-md overflow-hidden border border-border bg-card"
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
    <section className="py-20 md:py-28 overflow-hidden">
      <div className="max-w-6xl px-6 md:px-10 mb-10">
        <motion.h2
          initial={{ opacity: 0, y: 14 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="font-display text-3xl md:text-4xl text-foreground"
        >
          More explorations, from Dribbble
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
            className="fixed inset-4 md:inset-10 lg:inset-20 bg-card border border-border rounded-lg z-50 overflow-hidden"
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
            className="fixed inset-4 md:inset-10 lg:inset-20 bg-card border border-border rounded-lg z-50 overflow-hidden"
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

              <section>
                <h3 className="text-sm text-muted-foreground mb-2">01 — Problem</h3>
                <p className="text-lg">{project.problem}</p>
              </section>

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

              <section>
                <h3 className="text-sm text-muted-foreground mb-2">03 — Insights</h3>
                <ul className="list-disc pl-5 space-y-2">
                  {project.insights?.map((i, idx) => (
                    <li key={idx}>{i}</li>
                  ))}
                </ul>
              </section>

              <section>
                <h3 className="text-sm text-muted-foreground mb-2">04 — Solution</h3>
                <p>{project.solution}</p>
              </section>

              <section>
                <h3 className="text-sm text-muted-foreground mb-2">05 — Design Decisions</h3>
                <ul className="list-disc pl-5 space-y-2">
                  {project.designDecisions?.map((d, i) => (
                    <li key={i}>{d}</li>
                  ))}
                </ul>
              </section>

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
                      onError={(e) => {
                        e.currentTarget.style.display = 'none';
                      }}
                    />
                  </div>
                )}
              </section>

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
        className="group flex w-full flex-col gap-1 border-b border-border py-7 text-left first:border-t sm:flex-row sm:items-baseline sm:gap-6"
      >
        <span className="font-display text-base text-muted-foreground sm:w-16 sm:shrink-0">
          {project.year}
        </span>

        <span className="flex-1">
          <span className="font-display text-2xl text-foreground transition-colors group-hover:text-accent sm:text-3xl">
            {project.title}
          </span>
          <span className="mt-1 block max-w-xl text-base text-muted-foreground">
            {project.tagline || project.description}
          </span>
        </span>

        <span className="hidden shrink-0 text-sm text-muted-foreground sm:block">
          {project.tags?.[0]}
        </span>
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
          scrolled ? 'bg-background/90 backdrop-blur-md border-b border-border' : ''
        }`}
      >
        <div className="px-6 md:px-10 py-5 flex justify-between items-center">
          <a href="#" className="font-display text-lg text-foreground">
            Diya Karmakar
          </a>

          <div className="hidden md:flex items-center gap-8">
            <a href="#work" className="text-sm text-muted-foreground hover:text-foreground">
              Work
            </a>
            <a href="#about" className="text-sm text-muted-foreground hover:text-foreground">
              About
            </a>
            <a href="#contact" className="text-sm text-muted-foreground hover:text-foreground">
              Contact
            </a>
            <a
              href="https://calendly.com/diyakarmakar-uiux/introductory-call"
              target="_blank"
              rel="noopener noreferrer"
              className="text-sm text-foreground border-b border-foreground/30 pb-0.5 hover:border-foreground transition-colors"
            >
              Schedule a call
            </a>
          </div>

          <button
            onClick={() => setMenuOpen(!menuOpen)}
            className="md:hidden p-2 text-foreground"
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
  return (
    <section className="px-6 md:px-10 pt-40 pb-28 md:pt-52 md:pb-36">
      <div className="max-w-3xl">
        <motion.h1
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
          className="font-display text-[2.75rem] leading-[1.08] tracking-tight text-foreground sm:text-6xl md:text-7xl"
        >
          A product designer
          <br />
          who also builds the
          <br />
          AI underneath it.
        </motion.h1>

        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.25 }}
          className="mt-10 max-w-xl space-y-4 text-lg leading-relaxed text-muted-foreground"
        >
          <p>
            Built an AI networking agent end-to-end in 7 days, at Google&apos;s AI Build Cup. Fixed a UX bug on a live kiosk deployment that was quietly costing a client real revenue.
          </p>
          <p>
            I design things, and I understand the systems underneath them well enough to know whether they&apos;ll actually hold up.
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.6, delay: 0.5 }}
          className="mt-10"
        >
          <a
            href="#work"
            className="inline-flex items-center gap-2 text-base font-medium text-foreground border-b border-foreground/30 pb-0.5 hover:border-foreground transition-colors"
          >
            See the work
          </a>
        </motion.div>
      </div>
    </section>
  );
}

// About Section
function AboutSection() {
  return (
    <section id="about" className="px-6 py-20 md:px-10 md:py-28">
      <motion.div
        initial="initial"
        whileInView="animate"
        viewport={{ once: true, margin: '-100px' }}
        variants={staggerContainer}
        className="max-w-3xl"
      >
        <motion.h2
          variants={fadeInUp}
          className="font-display text-3xl text-foreground md:text-4xl"
        >
          About
        </motion.h2>

        <motion.div variants={fadeInUp} className="mt-8 space-y-5 text-lg leading-relaxed text-muted-foreground">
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
          className="mt-10 flex flex-wrap gap-x-5 gap-y-2"
        >
          {[
            'Product design',
            'UX strategy',
            'AI product design',
            'Human-AI interaction',
            'Design systems',
            'Prototyping',
            'Frontend development',
            'User research',
          ].map((skill, i) => (
            <span key={i} className="text-sm text-muted-foreground">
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
    <section id="work" className="px-6 py-20 md:px-10 md:py-28">
      <div className="max-w-3xl">
        <motion.h2
          initial={{ opacity: 0, y: 14 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="font-display text-3xl text-foreground md:text-4xl"
        >
          Selected work
        </motion.h2>

        <div className="mt-10">
          {projects.map((project, index) => (
            <ProjectListRow key={project.id} project={project} index={index} />
          ))}
        </div>
      </div>
    </section>
  );
}

// Contact Section
function ContactSection() {
  return (
    <section id="contact" className="px-6 py-20 md:px-10 md:py-28">
      <motion.div
        initial="initial"
        whileInView="animate"
        viewport={{ once: true, margin: '-100px' }}
        variants={staggerContainer}
        className="max-w-3xl"
      >
        <motion.h2
          variants={fadeInUp}
          className="font-display text-3xl text-foreground md:text-4xl"
        >
          Let&apos;s talk
        </motion.h2>

        <motion.p
          variants={fadeInUp}
          className="mt-5 max-w-lg text-lg leading-relaxed text-muted-foreground"
        >
          Have a role, project, or product in mind? I&apos;d like to hear about it.
        </motion.p>

        <motion.div variants={fadeInUp} className="mt-8">
          <a
            href="mailto:diyakarmakar.uiux@gmail.com"
            className="text-xl font-medium text-foreground border-b border-foreground/30 pb-0.5 hover:border-foreground transition-colors md:text-2xl"
          >
            diyakarmakar.uiux@gmail.com
          </a>
        </motion.div>

        <motion.div
          variants={fadeInUp}
          className="mt-10 flex flex-wrap gap-x-6 gap-y-2"
        >
          {[
            { href: 'https://www.linkedin.com/in/diya-karmakar/', label: 'LinkedIn' },
            { href: 'https://dribbble.com/Diya_Karmakar', label: 'Dribbble' },
            { href: 'https://github.com/diyakarmakar779', label: 'GitHub' },
            { href: 'https://x.com/diya_karmakar_', label: 'Twitter' },
            { href: 'https://www.instagram.com/_diyakarmakar_/', label: 'Instagram' }
          ].map(({ href, label }) => (
            <a
              key={label}
              href={href}
              target="_blank"
              rel="noopener noreferrer"
              className="text-sm text-muted-foreground hover:text-foreground transition-colors"
            >
              {label}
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
    <footer className="px-6 py-8 md:px-10 border-t border-border">
      <div className="max-w-6xl flex flex-col md:flex-row justify-between items-start md:items-center gap-3">
        <p className="text-sm text-muted-foreground">
          © 2026 Diya Karmakar
        </p>
        <p className="text-sm text-muted-foreground">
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
