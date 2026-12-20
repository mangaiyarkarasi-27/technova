
import {
  Monitor,
  BatteryCharging,
  Keyboard,
  HardDrive,
  Settings,
  ShieldCheck,
  ArrowUpRight
} from 'lucide-react'

const services = [
  {
    id: 1,
    number: '01',
    title: 'Screen Replacement',
    description:
      'Professional laptop display diagnosis and replacement for damaged or malfunctioning screens.',
    icon: Monitor,
    tag: 'DISPLAY'
  },
  {
    id: 2,
    number: '02',
    title: 'Battery Replacement',
    description:
      'Battery health checks and replacement solutions to restore dependable laptop performance.',
    icon: BatteryCharging,
    tag: 'POWER'
  },
  {
    id: 3,
    number: '03',
    title: 'Keyboard Repair',
    description:
      'Repair or replacement for unresponsive, damaged and malfunctioning laptop keyboards.',
    icon: Keyboard,
    tag: 'INPUT'
  },
  {
    id: 4,
    number: '04',
    title: 'SSD & RAM Upgrade',
    description:
      'Upgrade your storage and memory for smoother multitasking and improved everyday performance.',
    icon: HardDrive,
    tag: 'UPGRADE'
  },
  {
    id: 5,
    number: '05',
    title: 'Software Installation',
    description:
      'Operating system installation, driver configuration and essential software setup.',
    icon: Settings,
    tag: 'SOFTWARE'
  },
  {
    id: 6,
    number: '06',
    title: 'General Maintenance',
    description:
      'Laptop inspection, cleaning and preventive maintenance to help keep your device in good condition.',
    icon: ShieldCheck,
    tag: 'CARE'
  }
]

function Services() {
  return (
    <section
      id="services"
      className="section section-white"
    >
      <div className="container">

        {/* SECTION HEADER */}

        <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-6 mb-14">

          <div className="max-w-[620px]">

            <span className="section-label">
              WHAT WE DO
            </span>

            <h2 className="section-title">
              Expert care for
              <span className="text-[#86868b]">
                {' '}your technology.
              </span>
            </h2>

            <p className="section-description">
              From everyday maintenance to hardware upgrades,
              we provide practical laptop solutions to keep
              your technology performing at its best.
            </p>

          </div>

          <a
            href="#contact"
            className="inline-flex items-center gap-2 text-sm font-semibold text-[#171717] hover:text-[#2463eb] transition-colors shrink-0"
          >
            Request a service
            <ArrowUpRight size={17} />
          </a>

        </div>

        {/* SERVICES GRID */}

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">

          {services.map((service) => {
            const Icon = service.icon

            return (
              <article
                key={service.id}
                className="group relative p-7 sm:p-8 rounded-2xl border border-[#e5e5e7] bg-white hover:border-[#c7c7cc] hover:shadow-[0_12px_35px_rgba(0,0,0,0.05)] transition-all duration-300"
              >

                {/* CARD TOP */}

                <div className="flex items-center justify-between">

                  <span className="text-xs font-semibold tracking-[2px] text-[#a1a1a6]">
                    {service.number}
                  </span>

                  <span className="text-[9px] font-bold tracking-[1.5px] text-[#86868b] bg-[#f5f5f7] px-3 py-1.5 rounded-full">
                    {service.tag}
                  </span>

                </div>

                {/* ICON */}

                <div className="mt-9 mb-6 w-12 h-12 rounded-xl bg-[#f5f5f7] flex items-center justify-center group-hover:bg-[#171717] transition-colors duration-300">

                  <Icon
                    size={23}
                    strokeWidth={1.6}
                    className="text-[#171717] group-hover:text-white transition-colors duration-300"
                  />

                </div>

                {/* CONTENT */}

                <h3 className="text-xl font-bold text-[#171717]">
                  {service.title}
                </h3>

                <p className="mt-3 text-sm leading-7 text-[#6e6e73]">
                  {service.description}
                </p>

                {/* CTA */}

                <a
                  href="#contact"
                  className="inline-flex items-center gap-2 mt-7 text-xs font-semibold text-[#171717] group-hover:text-[#2463eb] transition-colors"
                >
                  Enquire about service
                  <ArrowUpRight size={15} />
                </a>

              </article>
            )
          })}

        </div>

        {/* BOTTOM NOTE */}

        <div className="mt-12 p-6 sm:p-8 rounded-2xl bg-[#f5f5f7] flex flex-col sm:flex-row sm:items-center sm:justify-between gap-5">

          <div>
            <h3 className="text-lg font-bold text-[#171717]">
              Not sure what your laptop needs?
            </h3>

            <p className="mt-2 text-sm text-[#6e6e73]">
              Tell us about the issue and enquire about a suitable service.
            </p>
          </div>

          <a
            href="#contact"
            className="btn btn-primary shrink-0"
          >
            Get Assistance
            <ArrowUpRight size={16} />
          </a>

        </div>

      </div>
    </section>
  )
}

export default Services
