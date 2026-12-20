
import {
  ArrowUpRight,
  Mail,
  Globe,
  MessageCircle,
  ArrowUp
} from 'lucide-react'

import { useTheme } from '../context/ThemeContext'

function Footer() {
  const { theme } = useTheme()
  const isDark = theme === 'dark'

  return (
    <footer
      className={`transition-colors duration-300 ${
        isDark
          ? 'bg-[#202023] text-white'
          : 'bg-[#171717] text-white'
      }`}
    >
      <div className="container py-16">

        <div
          className={`grid grid-cols-1 md:grid-cols-3 gap-12 pb-12 border-b ${
            isDark ? 'border-white/10' : 'border-white/10'
          }`}
        >

          {/* BRAND */}

          <div>
            <a href="#home" className="flex items-center gap-3">

              <span
                className={`w-10 h-10 rounded-full flex items-center justify-center font-bold ${
                  isDark
                    ? 'bg-white text-[#171717]'
                    : 'bg-white text-[#171717]'
                }`}
              >
                T.
              </span>

              <span className="text-xl font-extrabold text-white">
                TECHNOVA
              </span>

            </a>

            <p className="mt-5 max-w-xs text-sm leading-7 text-white/65">
              Premium laptops, reliable technology and
              professional technical services.
            </p>

            <div className="flex gap-3 mt-6">

              <a
                href="#contact"
                aria-label="Email"
                className="w-10 h-10 rounded-full border border-white/20 flex items-center justify-center text-white hover:bg-white hover:text-[#171717] transition-colors"
              >
                <Mail size={17} />
              </a>

              <a
                href="#contact"
                aria-label="Contact"
                className="w-10 h-10 rounded-full border border-white/20 flex items-center justify-center text-white hover:bg-white hover:text-[#171717] transition-colors"
              >
                <MessageCircle size={17} />
              </a>

              <a
                href="#home"
                aria-label="Website"
                className="w-10 h-10 rounded-full border border-white/20 flex items-center justify-center text-white hover:bg-white hover:text-[#171717] transition-colors"
              >
                <Globe size={17} />
              </a>

            </div>
          </div>

          {/* EXPLORE */}

          
<div>
  <h3 className="text-xs font-bold tracking-widest text-white">
    EXPLORE
  </h3>

  <div className="flex flex-col gap-4 mt-6 text-sm">
    <a
      href="#home"
      style={{ color: 'rgba(255,255,255,0.65)' }}
      className="hover:!text-white transition-colors"
    >
      Home
    </a>

    <a
      href="#products"
      style={{ color: 'rgba(255,255,255,0.65)' }}
      className="hover:!text-white transition-colors"
    >
      Laptops
    </a>

    <a
      href="#services"
      style={{ color: 'rgba(255,255,255,0.65)' }}
      className="hover:!text-white transition-colors"
    >
      Services
    </a>

    <a
      href="#about"
      style={{ color: 'rgba(255,255,255,0.65)' }}
      className="hover:!text-white transition-colors"
    >
      About Us
    </a>
  </div>
</div>


          {/* CONNECT */}

          <div>
            <h3 className="text-xs font-bold tracking-widest text-white">
              LET'S CONNECT
            </h3>

            <p className="mt-6 text-sm leading-7 text-white/65">
              Looking for a laptop or technical assistance?
              Get in touch with TECHNOVA.
            </p>

            <a
              href="#contact"
              className="inline-flex items-center gap-2 mt-6 px-5 py-3 rounded-full bg-white text-[#171717] text-xs font-semibold hover:bg-[#e5e5e5] transition-colors"
            >
              Get in Touch
              <ArrowUpRight size={15} />
            </a>
          </div>

        </div>

        {/* COPYRIGHT */}

        <div className="flex flex-col sm:flex-row justify-between items-center gap-5 pt-7">

          <p className="text-xs text-white/50">
            © {new Date().getFullYear()} TECHNOVA. All rights reserved.
          </p>

          <a
            href="#home"
            aria-label="Back to top"
            className="w-10 h-10 rounded-full border border-white/20 flex items-center justify-center text-white hover:bg-white hover:text-[#171717] transition-colors"
          >
            <ArrowUp size={17} />
          </a>

        </div>

      </div>
    </footer>
  )
}

export default Footer
