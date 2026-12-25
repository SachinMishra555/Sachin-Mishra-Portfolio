export default function Footer() {
  return (
    <footer id="contact" className="relative overflow-hidden text-center py-20 md:pt-20 md:pb-[140px]">
      {/* Background image */}
      <div
        className="absolute inset-0 z-0 bg-cover bg-center bg-no-repeat"
        style={{ backgroundImage: "url('/footer-bg.png')" }}
        aria-hidden="true"
      />

      <div className="relative z-10 max-w-[1240px] mx-auto px-5 md:px-7 flex flex-col items-center">
        {/* Eyebrow */}
        <p className="reveal text-[16px] md:text-[18px] text-white/65 mb-2">
          Let&apos;s work together
        </p>

        {/* Heading */}
        <h2 className="reveal reveal-d1 font-heading font-bold text-[24px] md:text-[44px] tracking-tight text-white mb-4 md:mb-8 leading-tight">
          Have a product role or project in mind?
        </h2>

        {/* Subtext */}
        <p className="reveal reveal-d2 text-[14px] md:text-[18px] text-white/70 mb-6 md:mb-8">
          Available for full-time Product Designer roles across India, remote, and hybrid teams.
        </p>

        {/* Buttons */}
        <div className="reveal reveal-d3 flex flex-wrap justify-center gap-3 md:gap-6 mb-8">
          <a
            href="mailto:jimishra043@gmail.com"
            className="inline-flex items-center justify-center px-5 py-2.5 md:px-7 md:py-3 rounded-[11px] bg-accent text-[#1a1305] text-[14px] md:text-[18px] font-semibold hover:bg-accent-hover hover:-translate-y-0.5 hover:shadow-[0_8px_24px_rgba(245,197,24,0.3)] transition-all duration-200"
          >
            Send me an email
          </a>
          <a
            href="/sachinmishra.pdf"
            download
            className="inline-flex items-center justify-center px-5 py-2.5 md:px-7 md:py-3 rounded-[11px] bg-transparent text-white text-[14px] md:text-[18px] font-medium border border-white/28 hover:border-white/60 hover:bg-white/5 hover:-translate-y-0.5 transition-all duration-200"
          >
            Download CV
          </a>
        </div>

        {/* Contact links (Email + LinkedIn; public phone removed) */}
        <div className="reveal reveal-d4 flex flex-wrap justify-center gap-7">
          <a
            href="https://linkedin.com/in/sachin-mishra-8250b51a1"
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-2 text-[15px] text-white/75 underline underline-offset-4 hover:text-white transition-colors"
          >
            <img src="/linkedin.png" alt="LinkedIn" className="w-7 h-7 rounded-md object-contain flex-shrink-0" />
            Reach out on LinkedIn
          </a>
        </div>
      </div>
    </footer>
  )
}
