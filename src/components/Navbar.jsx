
import { useState } from 'react'

import {
  Menu,
  X,
  ArrowUpRight,
  Sun,
  Moon
} from 'lucide-react'

import { useTheme } from '../context/ThemeContext'

const navLinks = [
  { name: 'Home', href: '#home' },
  { name: 'Laptops', href: '#products' },
  { name: 'Services', href: '#services' },
  { name: 'About', href: '#about' },
  { name: 'Contact', href: '#contact' },
]

function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false)

  const { theme, toggleTheme } = useTheme()
  const isDark = theme === 'dark'

  const closeMenu = () => setMenuOpen(false)

  return (
    <header
      className={`sticky top-0 z-50 w-full backdrop-blur-xl border-b transition-colors duration-300 ${
        isDark
          ? 'bg-[#111111]/95 border-[#303030]'
          : 'bg-white/95 border-[#e5e5e7]'
      }`}
    >
      <nav
        className="container h-[76px] flex items-center justify-between gap-3"
        aria-label="Main navigation"
      >

        {/* BRAND */}

        <a
          href="#home"
          onClick={closeMenu}
          className="flex items-center gap-3 shrink-0"
          aria-label="TECHNOVA home"
        >
          <span
            className={`w-10 h-10 shrink-0 rounded-full flex items-center justify-center font-bold text-sm ${
              isDark
                ? 'bg-white text-[#171717]'
                : 'bg-[#171717] text-white'
            }`}
          >
            T.
          </span>

          
<span
  style={{ color: isDark ? '#ffffff' : '#171717' }}
  className="font-[Manrope] text-[21px] font-extrabold tracking-[-1px]"
>
  TECHNOVA
</span>

        </a>

        {/* DESKTOP NAVIGATION */}

        <div className="hidden lg:flex items-center gap-9">
          {navLinks.map((link) => (
            <a
              key={link.name}
              href={link.href}
              className={`text-[13px] font-medium transition-colors duration-200 ${
                isDark
                  ? 'text-[#b0b0b0] hover:text-white'
                  : 'text-[#55555a] hover:text-black'
              }`}
            >
              {link.name}
            </a>
          ))}
        </div>

        {/* DESKTOP ACTIONS */}

        <div className="hidden lg:flex items-center gap-4">

          <button
            type="button"
            onClick={toggleTheme}
            aria-label={`Switch to ${isDark ? 'light' : 'dark'} mode`}
            title={`Switch to ${isDark ? 'light' : 'dark'} mode`}
            className={`w-10 h-10 shrink-0 rounded-full border flex items-center justify-center transition-all duration-300 hover:scale-105 ${
              isDark
                ? 'border-[#383838] text-yellow-300 hover:bg-[#292929]'
                : 'border-[#e5e5e7] text-[#171717] hover:bg-[#f5f5f7]'
            }`}
          >
            {isDark
              ? <Sun size={18} strokeWidth={1.8} />
              : <Moon size={18} strokeWidth={1.8} />
            }
          </button>

          <a
            href="#contact"
            className={`inline-flex items-center gap-2 text-[13px] font-semibold px-5 py-3 rounded-full transition-colors duration-300 ${
              isDark
                ? 'bg-white text-[#171717] hover:bg-[#e5e5e5]'
                : 'bg-[#171717] text-white hover:bg-[#333333]'
            }`}
          >
            Enquire Now
            <ArrowUpRight size={15} />
          </a>
        </div>

        {/* MOBILE ACTIONS */}

        <div className="flex lg:hidden items-center gap-2">

          <button
            type="button"
            onClick={toggleTheme}
            aria-label={`Switch to ${isDark ? 'light' : 'dark'} mode`}
            className={`w-10 h-10 shrink-0 rounded-full border flex items-center justify-center ${
              isDark
                ? 'border-[#383838] text-yellow-300'
                : 'border-[#e5e5e7] text-[#171717]'
            }`}
          >
            {isDark ? <Sun size={19} /> : <Moon size={19} />}
          </button>

          <button
            type="button"
            onClick={() => setMenuOpen((prev) => !prev)}
            className={`w-10 h-10 flex items-center justify-center rounded-full border ${
              isDark
                ? 'border-[#383838] text-white hover:bg-[#292929]'
                : 'border-[#e5e5e7] text-[#171717] hover:bg-[#f5f5f7]'
            }`}
            aria-label={menuOpen ? 'Close menu' : 'Open menu'}
            aria-expanded={menuOpen}
            aria-controls="mobile-navigation"
          >
            {menuOpen ? <X size={21} /> : <Menu size={21} />}
          </button>
        </div>
      </nav>

      {/* MOBILE NAVIGATION */}

      <div
        id="mobile-navigation"
        className={`lg:hidden overflow-hidden border-t transition-all duration-300 ${
          isDark
            ? 'bg-[#111111] border-[#303030]'
            : 'bg-white border-[#e5e5e7]'
        } ${
          menuOpen
            ? 'max-h-[380px] opacity-100 visible'
            : 'max-h-0 opacity-0 invisible border-transparent'
        }`}
      >
        <div className="container py-4 flex flex-col">

          {navLinks.map((link) => (
            <a
              key={link.name}
              href={link.href}
              onClick={closeMenu}
              className={`py-3.5 border-b text-[14px] font-medium transition-colors ${
                isDark
                  ? 'border-[#292929] text-[#c5c5c5] hover:text-white'
                  : 'border-[#f0f0f2] text-[#444448] hover:text-black'
              }`}
            >
              {link.name}
            </a>
          ))}

          <a
            href="#contact"
            onClick={closeMenu}
            className={`mt-4 inline-flex items-center justify-center gap-2 rounded-full py-3.5 text-sm font-semibold ${
              isDark
                ? 'bg-white text-[#171717]'
                : 'bg-[#171717] text-white'
            }`}
          >
            Enquire Now
            <ArrowUpRight size={16} />
          </a>
        </div>
      </div>
    </header>
  )
}

export default Navbar
