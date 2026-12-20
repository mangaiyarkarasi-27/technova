
import {
  Award,
  ShieldCheck,
  Headphones,
  ArrowUpRight
} from 'lucide-react'

const highlights = [
  {
    icon: ShieldCheck,
    number: '01',
    title: 'Quality First',
    description:
      'Thoughtfully selected technology products with a focus on quality and reliability.'
  },
  {
    icon: Award,
    number: '02',
    title: 'Professional Expertise',
    description:
      'Practical technical solutions and careful attention to every service requirement.'
  },
  {
    icon: Headphones,
    number: '03',
    title: 'Customer Focus',
    description:
      'Helpful guidance and personalised assistance throughout your technology journey.'
  }
]

function About() {
  const handleImageError = (event) => {
    event.currentTarget.onerror = null

    event.currentTarget.src =
      'https://images.unsplash.com/photo-1496181133206-80ce9b88a853?w=1600&auto=format&fit=crop&q=85'
  }

  return (
    <section
      id="about"
      className="section section-light"
    >
      <div className="container">

        {/* INTRODUCTION */}

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-20 items-start">

          <div>

            <span className="section-label">
              ABOUT TECHNOVA
            </span>

            <h2 className="section-title max-w-[550px]">
              More than technology.
              <span className="block text-[#86868b]">
                A better experience.
              </span>
            </h2>

          </div>

          <div className="lg:pt-9">

            <p className="text-base sm:text-lg leading-8 text-[#6e6e73]">
              At TECHNOVA, we believe choosing the right
              technology should feel simple, informed and
              effortless.
            </p>

            <p className="mt-5 text-sm sm:text-base leading-8 text-[#86868b]">
              From discovering the right laptop to getting
              dependable technical support, our goal is to
              bring products and services together in one
              convenient destination.
            </p>

            <a
              href="#contact"
              className="inline-flex items-center gap-2 mt-8 text-sm font-semibold text-[#171717] hover:text-[#2463eb] transition-colors"
            >
              Connect with TECHNOVA
              <ArrowUpRight size={17} />
            </a>

          </div>

        </div>

        {/* BRAND VISUAL */}

        <div className="relative mt-14 sm:mt-16 lg:mt-20 overflow-hidden rounded-2xl bg-[#e8e8ea]">

          <img
            src="https://images.unsplash.com/photo-1496181133206-80ce9b88a853?w=1600&auto=format&fit=crop&q=85"
            alt="Premium laptop and modern technology workspace"
            loading="eager"
            decoding="async"
            onError={handleImageError}
            className="block w-full h-[260px] sm:h-[360px] lg:h-[440px] object-cover object-center"
          />

          {/* IMAGE OVERLAY */}

          <div className="absolute inset-0 bg-gradient-to-r from-black/60 via-black/20 to-transparent pointer-events-none" />

          {/* IMAGE CONTENT */}

          <div className="absolute left-6 sm:left-12 lg:left-16 bottom-8 sm:bottom-12 max-w-[420px] pointer-events-none">

            <p className="text-[10px] sm:text-xs font-semibold tracking-[3px] uppercase text-white/80 mb-4">
              THE TECHNOVA APPROACH
            </p>

            <h3 className="text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight leading-tight text-white">
              Technology that works for you.
            </h3>

          </div>

        </div>

        {/* BRAND HIGHLIGHTS */}

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 lg:gap-12 mt-14 sm:mt-16 lg:mt-20">

          {highlights.map((item) => {

            const Icon = item.icon

            return (
              <article
                key={item.number}
                className="border-t border-[#d2d2d7] pt-6"
              >

                <div className="flex items-center justify-between">

                  <span className="text-xs font-semibold tracking-[2px] text-[#a1a1a6]">
                    {item.number}
                  </span>

                  <Icon
                    size={22}
                    strokeWidth={1.5}
                    className="text-[#171717]"
                  />

                </div>

                <h3 className="mt-7 text-xl font-bold text-[#171717]">
                  {item.title}
                </h3>

                <p className="mt-3 text-sm leading-7 text-[#6e6e73]">
                  {item.description}
                </p>

              </article>
            )

          })}

        </div>

      </div>
    </section>
  )
}

export default About
