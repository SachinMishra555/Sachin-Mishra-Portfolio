import { useState } from 'react'
import { ArrowRight, Sparkles } from 'lucide-react'

const FILTERS = [
  { id: 'all', label: 'All Work' },
  { id: 'ai', label: 'Includes AI' },
  { id: 'product', label: 'Product Design' },
  { id: 'strategy', label: 'UX Strategy' },
]

const PROJECTS = [
  {
    id: 'salescoach',
    slug: '/work/salescoach',
    title: 'SalesCoach',
    subtitle: 'AI-Powered Sales Performance',
    aiBadge: 'ET AI Awards 2026 Shortlisted · AI Product',
    categories: ['ai', 'product', 'strategy'],
    description:
      'How might we help sales representatives improve conversations and team productivity through real-time AI assistance?',
    role: 'Led sales rep & manager workflows (2-designer team)',
    tags: ['AI SaaS', 'Human-in-the-Loop', 'Enterprise Platform', '4 Role Panels', 'Interactive Demo'],
    reverse: true,
    image: '/salescoach-cover.png',
    imageBg: 'linear-gradient(160deg,#0d1117 0%,#161b22 100%)',
    figmaLink: 'https://www.behance.net/gallery/257142097/AI-Powered-SalesCoach',
  },
  {
    id: 'quick-commerce',
    slug: '/work/tamimi-checkout',
    title: 'Tamimi Markets — Checkout',
    subtitle: 'Predictable Grocery Checkout for iOS',
    categories: ['product'],
    description:
      'How might we make mobile grocery checkout faster, more predictable, and free of late-stage fulfilment surprises?',
    role: 'Solo Product Designer',
    tags: ['Live on Play & App Store', 'Quick Commerce', 'iOS & Android', 'Trade-offs', 'Interactive Demo'],
    reverse: false,
    video: '/quick-commerce-cover.mp4',
    imageBg: 'linear-gradient(160deg,#171717 0%,#0b0b0b 100%)',
    figmaLink:
      'https://www.figma.com/design/dmrmqZ6XM4CdeY8qZEub9j/Mobile-App--Developer-Handoff--?node-id=169-2788&t=g0fQZOERUoMO3vEd-1',
  },
  {
    id: 'nimbus-mobile',
    slug: '/work/nimbus',
    title: 'Nimbus Mobile App',
    subtitle: 'Courier & Logistics Experience for iOS',
    aiBadge: 'Agent-Ready Figma MCP Specs',
    categories: ['ai', 'product', 'strategy'],
    description:
      'How might we simplify urgent air-cargo shipping by making package sizing, IATA DGR compliance, and multi-tier booking intuitive?',
    role: 'Product Designer | UX Strategy',
    tags: ['Logistics Tech', 'Agent-Ready Specs', 'UX Strategy', 'iOS Guidelines', 'Interactive Demo'],
    reverse: true,
    image: '/nimbus-cover.png',
    imageBg: '#10100C',
    figmaLink:
      'https://www.figma.com/design/g4YGAG0SkiL80YjJ1PlUV2/Nimbus-Mobile-App?node-id=33-1207&t=SoZNn6S6SUwyF7ky-1',
  },
  {
    id: 'omarieden',
    slug: '/work/omarieden',
    title: 'Omarieden',
    subtitle: '0→1 Luxury Retail & Bilingual Commerce',
    categories: ['product', 'strategy'],
    description:
      'How might we translate a physical luxury department store in Saudi Arabia into a live, bilingual (LTR/RTL) digital shopping experience?',
    role: 'Led sales rep & manager workflows (2-designer team)',
    tags: ['Live Since Nov 2025', 'Design System', 'RTL/LTR', 'Client Discovery', 'Interactive Demo'],
    reverse: false,
    image: '/omarieden-cover.png',
    imageBg: 'linear-gradient(160deg,#3a1a10 0%,#1c0c08 100%)',
    figmaLink:
      'https://www.figma.com/design/xvbVjvWc2pbznI2lSl6p6S/Omarieden-_-Website-Design.?node-id=1-3&t=xFwfvmBhLsXra7Ew-1',
  },
]

function ProjectCard({ project, onOpenCaseStudy }) {
  return (
    <article className="grid grid-cols-1 md:grid-cols-2 bg-elevated rounded-[16px] overflow-hidden md:min-h-[480px] hover:-translate-y-1 hover:shadow-[0_16px_48px_rgba(0,0,0,0.45)] transition-all duration-300 p-3 md:p-[30px] gap-3 md:gap-6">
      {/* Media */}
      <div
        className={`relative rounded-xl overflow-hidden transform-gpu min-h-[200px] md:min-h-[420px] ${
          project.reverse ? 'md:order-2' : 'md:order-1'
        }`}
        style={{ background: project.imageBg }}
      >
        {project.aiBadge && (
          <span className="absolute top-3 left-3 z-10 inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-black/75 border border-accent/40 text-accent text-[11px] md:text-[13px] font-medium backdrop-blur-md">
            <Sparkles size={13} />
            {project.aiBadge}
          </span>
        )}

        {project.video ? (
          <video
            src={project.video}
            autoPlay
            loop
            muted
            playsInline
            preload="auto"
            className="absolute inset-0 w-full h-full object-cover"
            onError={(e) => {
              console.error('Video failed to load:', project.video, e)
            }}
          />
        ) : (
          <img
            src={project.image}
            alt={project.title}
            className="w-full h-full object-cover hover:scale-[1.02] transition-transform duration-500"
            loading="lazy"
            decoding="async"
            onError={(e) => {
              e.currentTarget.style.display = 'none'
            }}
          />
        )}
      </div>

      {/* Content */}
      <div className={`flex flex-col justify-center p-4 md:p-0 ${project.reverse ? 'md:order-1' : 'md:order-2'}`}>
        <h3 className="font-heading font-bold text-[18px] md:text-[40px] text-white tracking-tight mb-2 md:mb-3">
          {project.title}
        </h3>
        <p className="font-accent italic text-accent text-[13px] md:text-[24px] mb-2 md:mb-3">{project.subtitle}</p>
        <p className="text-white/45 text-[12px] md:text-[18px] leading-relaxed mb-2 md:mb-6">{project.description}</p>
        <p className="text-white/70 text-[12px] md:text-[20px] mb-3 md:mb-6">My Role: {project.role}</p>

        <div className="flex flex-wrap gap-1.5 md:gap-3 mb-5">
          {project.tags.map((tag) => (
            <span
              key={tag}
              className="text-[11.5px] md:text-[15px] text-white/70 border border-white/10 rounded-[11px] px-3 py-1.5 hover:border-accent hover:text-accent transition-colors duration-200"
            >
              {tag}
            </span>
          ))}
        </div>

        {project.slug ? (
          <a
            href={project.slug}
            onClick={(e) => {
              if (!e.metaKey && !e.ctrlKey && !e.shiftKey && onOpenCaseStudy) {
                e.preventDefault()
                onOpenCaseStudy(project.slug)
              }
            }}
            className="inline-flex items-center justify-center gap-2 w-full py-3 rounded-[11px] bg-accent text-[#1A1C1E] text-[18px] font-medium no-underline hover:bg-accent-hover hover:-translate-y-0.5 transition-all duration-200"
          >
            Read Case Study
            <ArrowRight size={15} strokeWidth={2.2} />
          </a>
        ) : (
          <a
            href={project.figmaLink}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center justify-center gap-2 w-full py-3 rounded-[11px] bg-accent text-[#1A1C1E] text-[18px] font-medium no-underline hover:bg-accent-hover hover:-translate-y-0.5 transition-all duration-200"
          >
            Explore in Figma
            <ArrowRight size={15} strokeWidth={2.2} />
          </a>
        )}
      </div>
    </article>
  )
}

export default function Work({ onOpenCaseStudy }) {
  const [activeFilter, setActiveFilter] = useState('all')

  const filteredProjects =
    activeFilter === 'all'
      ? PROJECTS
      : PROJECTS.filter((p) => p.categories.includes(activeFilter))

  return (
    <section id="work" className="px-3 py-16 md:py-20">
      <div className="max-w-[1240px] mx-auto">
        <p className="reveal text-center text-[20px] uppercase text-white/35 mb-2">
          Selected Work
        </p>
        <h2 className="reveal reveal-d1 font-heading font-bold text-center text-[28px] md:text-[40px] tracking-tight text-white mb-6">
          Projects that made a difference
        </h2>

        {/* Scannable Filter Pills */}
        <div className="reveal flex flex-wrap justify-center gap-2 md:gap-3 mb-10">
          {FILTERS.map((filter) => {
            const isActive = activeFilter === filter.id
            return (
              <button
                key={filter.id}
                type="button"
                onClick={() => setActiveFilter(filter.id)}
                className={`inline-flex items-center gap-1.5 px-4 py-2 rounded-full text-[12px] md:text-[14px] font-medium border transition-all duration-200 cursor-pointer ${
                  isActive
                    ? 'bg-accent text-[#1A1C1E] border-accent'
                    : 'bg-elevated text-white/70 border-white/10 hover:border-accent/60 hover:text-white'
                }`}
              >
                {filter.id === 'ai' && <Sparkles size={13} />}
                {filter.label}
              </button>
            )
          })}
        </div>

        <div className="flex flex-col gap-4 md:gap-8">
          {filteredProjects.map((p) => (
            <ProjectCard key={p.id} project={p} onOpenCaseStudy={onOpenCaseStudy} />
          ))}
        </div>
      </div>
    </section>
  )
}
