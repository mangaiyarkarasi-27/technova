
import {
  ArrowRight,
  ArrowUpRight,
  ShieldCheck,
  Wrench,
  Truck
} from 'lucide-react'

function Hero() {
  return (
    <section
      id="home"
      className="relative bg-white overflow-hidden"
    >
      <div className="container min-h-[calc(100vh-76px)] grid grid-cols-1 lg:grid-cols-2 items-center gap-12 lg:gap-16 pt-10 lg:pt-12 pb-16 lg:pb-20">

        {/* LEFT CONTENT */}

        <div className="max-w-[570px] animate-fade-up">

          <span className="inline-block text-[11px] font-bold tracking-[2.5px] uppercase text-[#86868b] mb-7">
            Welcome to TECHNOVA
          </span>

          <h1 className="text-[46px] sm:text-[58px] lg:text-[66px] font-bold leading-[1.12] tracking-[-3px] text-[#171717]">
            Find your
            <br />
            perfect

            <span className="block text-[#86868b]">
              technology.
            </span>
          </h1>

          <p className="max-w-[470px] mt-7 text-[15px] sm:text-base leading-[1.9] text-[#6e6e73]">
            Discover thoughtfully selected laptops and
            reliable technical services designed to keep
            you connected, productive and ahead.
          </p>

          {/* BUTTONS */}

          <div className="flex flex-wrap items-center gap-4 mt-9">

            <a
              href="#products"
              className="btn btn-primary"
            >
              Explore Collection
              <ArrowRight size={17} />
            </a>

            <a
              href="#services"
              className="inline-flex items-center gap-2 text-sm font-semibold text-[#171717] hover:text-[#2463eb] transition-colors"
            >
              Explore Services
              <ArrowUpRight size={17} />
            </a>

          </div>

          {/* TRUST INDICATORS */}

          <div className="grid grid-cols-3 gap-5 mt-14 pt-7 border-t border-[#e5e5e7]">

            <div className="flex flex-col gap-2">
              <ShieldCheck
                size={21}
                strokeWidth={1.6}
                className="text-[#171717]"
              />

              <span className="text-[11px] sm:text-xs font-medium text-[#6e6e73]">
                Quality Products
              </span>
            </div>

            <div className="flex flex-col gap-2">
              <Wrench
                size={21}
                strokeWidth={1.6}
                className="text-[#171717]"
              />

              <span className="text-[11px] sm:text-xs font-medium text-[#6e6e73]">
                Expert Repairs
              </span>
            </div>

            <div className="flex flex-col gap-2">
              <Truck
                size={21}
                strokeWidth={1.6}
                className="text-[#171717]"
              />

              <span className="text-[11px] sm:text-xs font-medium text-[#6e6e73]">
                Personal Support
              </span>
            </div>

          </div>

        </div>

        {/* RIGHT PRODUCT IMAGE */}

        <div className="relative w-full">

          <div className="relative overflow-hidden rounded-[22px] bg-[#f5f5f7]">

            <img
              src="https://images.unsplash.com/photo-1496181133206-80ce9b88a853?w=1200&auto=format&fit=crop&q=90"
              alt="Premium laptop product showcase"
              className="w-full aspect-[5/4] object-cover"
            />

          </div>

          {/* IMAGE CAPTION */}

          <div className="flex items-center justify-between mt-5 px-1">

            <div>
              <p className="text-[11px] uppercase tracking-[2px] text-[#86868b] font-semibold">
                Discover the difference
              </p>

              <p className="mt-1 text-sm font-semibold text-[#171717]">
                Technology made personal.
              </p>
            </div>

            <a
              href="#products"
              aria-label="Explore laptop collection"
              className="w-11 h-11 rounded-full border border-[#e5e5e7] flex items-center justify-center hover:bg-[#171717] hover:text-white hover:border-[#171717] transition-all duration-300"
            >
              <ArrowUpRight size={19} />
            </a>

          </div>

        </div>

      </div>
    </section>
  )
}

export default Hero
