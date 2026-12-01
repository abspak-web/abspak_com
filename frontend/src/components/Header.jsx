import { useState, useEffect } from 'react'
import { useLocation, Link } from 'react-router-dom'
import { motion, AnimatePresence } from 'framer-motion'
import logo from '../assets/imgs/website-icon.jpeg'

const navItems = [
  { to: '#uk-advantage', label: 'Study Destinations', sectionId: 'uk-advantage', hasDropdown: false, isPage: false },
  { to: '#services', label: 'Our Services', sectionId: 'services', hasDropdown: false, isPage: false },
  { to: '/ielts', label: 'IELTS/PTE', sectionId: 'guidance', hasDropdown: false, isPage: true },
  {
    label: 'About',
    hasDropdown: true,
    isPage: false,
    dropdownItems: [
      { to: '/about', label: 'About Us', isPage: true },
      { to: '/team', label: 'Team', isPage: true }
    ]
  },
  { to: '/blog', label: 'Blogs', sectionId: 'resources', hasDropdown: false, isPage: true },
  { to: '#contact', label: 'Contact Us', sectionId: 'contact', hasDropdown: false, isPage: false },
]

const socialLinks = [
  { name: 'Facebook', href: 'https://www.facebook.com/p/ABS-English-Academy-100083474193781/' },
  { name: 'Instagram', href: 'https://www.instagram.com/absconsultants.ielts?evlk=a212NG82bzk0dm55' },
  { name: 'TikTok', href: 'https://www.tiktok.com/@absielts?_r=1&_t=ZS-99v68pxRLcK' },
  { name: 'LinkedIn', href: 'https://www.linkedin.com/in/zafar-ali-88a308240/' },
]

export default function Header() {
  const location = useLocation()
  const [isScrolled, setIsScrolled] = useState(false)
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false)
  const [openDropdown, setOpenDropdown] = useState(null)

  const [activeSection, setActiveSection] = useState('')

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20)
    }
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  // Handle hash navigation on page load
  useEffect(() => {
    if (location.pathname === '/' && window.location.hash) {
      const hash = window.location.hash.substring(1)
      setTimeout(() => {
        const element = document.getElementById(hash)
        if (element) {
          const headerOffset = 100
          const elementPosition = element.getBoundingClientRect().top
          const offsetPosition = elementPosition + window.pageYOffset - headerOffset
          window.scrollTo({
            top: offsetPosition,
            behavior: 'smooth'
          })
          setActiveSection(`#${hash}`)
        }
      }, 100)
    }
  }, [location.pathname])

  const scrollToSection = (item, preventDefault = true, e = null) => {
    if (e && preventDefault) {
      e.preventDefault()
    }

    // If it's a page link, navigate to it (handled by Link component, but keep for anchor fallback)
    if (item.isPage) {
      return // Link component handles navigation
    }

    // If not on home page, navigate to home first
    if (location.pathname !== '/') {
      window.location.href = `/#${item.sectionId}`
      return
    }

    // Scroll to section on home page
    const element = document.getElementById(item.sectionId)
    if (element) {
      const headerOffset = 100 // Account for sticky header
      const elementPosition = element.getBoundingClientRect().top
      const offsetPosition = elementPosition + window.pageYOffset - headerOffset

      window.scrollTo({
        top: offsetPosition,
        behavior: 'smooth'
      })

      // Update active section
      setActiveSection(item.to)

      // Update URL hash without scrolling
      window.history.pushState(null, '', item.to)

      // Close mobile menu if open
      setIsMobileMenuOpen(false)
    }
  }

  return (
    <header className="sticky top-0 z-50">
      {/* Top Bar - Dark Blue with Contact Info */}
      <div className="bg-[#0F2B3D] text-white py-2">
        <div className="max-w-7xl mx-auto px-4">
          <div className="flex flex-col md:flex-row items-center justify-between text-sm gap-2 md:gap-0">
            {/* Phone and Email - Left Side */}
            <div className="flex items-center gap-4 md:gap-6 text-xs md:text-sm">
              <a href="tel:+923199163311" className="hover:text-secondary transition whitespace-nowrap">
                0319 9163311
              </a>
              <a href="mailto:info.absenglish@gmail.com" className="hover:text-secondary transition whitespace-nowrap">
                info.absenglish@gmail.com
              </a>
            </div>
            {/* Social Icons - Right Side */}
            <div className="flex items-center gap-3 md:gap-4">
              <div className="flex items-center gap-2 md:gap-3">
                {socialLinks.map((social) => (
                  <a
                    key={social.name}
                    href={social.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-4 h-4 md:w-5 md:h-5 hover:text-secondary transition flex items-center justify-center"
                    aria-label={social.name}
                  >
                    {social.name === 'Facebook' && (
                      <svg viewBox="0 0 24 24" fill="currentColor" className="w-full h-full">
                        <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z" />
                      </svg>
                    )}
                    {social.name === 'Instagram' && (
                      <svg viewBox="0 0 24 24" fill="currentColor" className="w-full h-full">
                        <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z" />
                      </svg>
                    )}
                    {social.name === 'TikTok' && (
                      <svg viewBox="0 0 24 24" fill="currentColor" className="w-full h-full">
                        <path d="M12.525.02c1.31-.02 2.61-.01 3.91-.02.08 1.53.63 3.09 1.75 4.17 1.12 1.11 2.7 1.62 4.24 1.79v4.03c-1.44-.05-2.89-.35-4.2-.97-.57-.26-1.1-.59-1.62-.93-.01 2.92.01 5.84-.02 8.75-.08 1.4-.54 2.79-1.35 3.94-1.31 1.92-3.58 3.17-5.91 3.21-1.43.08-2.86-.31-4.08-1.03-2.02-1.19-3.44-3.37-3.65-5.71-.02-.5-.03-1-.01-1.49.18-1.9 1.12-3.72 2.58-4.96 1.66-1.44 3.98-2.13 6.15-1.72.02 1.48-.04 2.96-.04 4.44-.99-.32-2.15-.23-3.02.37-.63.41-1.11 1.04-1.36 1.75-.21.51-.15 1.07-.14 1.61.24 1.64 1.82 3.02 3.5 2.87 1.12-.01 2.19-.66 2.77-1.61.19-.33.4-.67.41-1.06.1-1.79.06-3.57.07-5.36.01-4.03-.01-8.05.02-12.07z" />
                      </svg>
                    )}
                    {social.name === 'LinkedIn' && (
                      <svg viewBox="0 0 24 24" fill="currentColor" className="w-full h-full">
                        <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
                      </svg>
                    )}
                  </a>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Navigation Bar */}
      <div
        className={`bg-white border-b transition-all duration-300 ${isScrolled ? 'shadow-md' : ''
          }`}
      >
        <div className="max-w-7xl mx-auto px-4">
          <div className="flex items-center justify-between py-3">
            {/* Logo */}
            <a
              href="/"
              className="flex items-center gap-3"
              onClick={(e) => {
                if (location.pathname === '/') {
                  e.preventDefault()
                  window.scrollTo({ top: 0, behavior: 'smooth' })
                  setActiveSection('')
                  window.history.pushState(null, '', '/')
                }
              }}
            >
              <img
                src={logo}
                alt="ABS Education Consultants"
                className="h-12 md:h-14 w-auto"
              />
            </a>

            {/* Desktop Navigation */}
            <nav className="hidden lg:flex items-center gap-1">
              {navItems.map((item) => {
                const isActive = (item.isPage && item.to && location.pathname === item.to) ||
                  (!item.isPage && item.to && location.pathname === '/' && (activeSection === item.to || window.location.hash === item.to))

                if (item.hasDropdown) {
                  return (
                    <div key={item.label} className="relative group">
                      <button className={`flex items-center gap-1 px-4 py-2 text-sm font-medium transition ${(item.dropdownItems.some(subItem => location.pathname === subItem.to)) ? 'text-primary' : 'text-slate-700 hover:text-primary'}`}>
                        {item.label}
                        <svg className="w-4 h-4 ml-1" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 9l-7 7-7-7" /></svg>
                      </button>
                      <div className="absolute left-0 mt-2 w-48 bg-white rounded-md shadow-lg opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-200 z-50">
                        <div className="py-2 flex flex-col">
                          {item.dropdownItems.map((subItem) => (
                            <Link
                              key={subItem.to}
                              to={subItem.to}
                              className={`block px-4 py-2 text-sm font-medium transition ${location.pathname === subItem.to ? 'text-primary bg-slate-50' : 'text-slate-700 hover:text-primary hover:bg-slate-50'}`}
                            >
                              {subItem.label}
                            </Link>
                          ))}
                        </div>
                      </div>
                    </div>
                  )
                }

                if (item.isPage) {
                  return (
                    <Link
                      key={item.to}
                      to={item.to}
                      className={`flex items-center gap-1 px-4 py-2 text-sm font-medium transition ${isActive
                          ? 'text-primary'
                          : 'text-slate-700 hover:text-primary'
                        }`}
                    >
                      {item.label}
                    </Link>
                  )
                }

                return (
                  <a
                    key={item.to}
                    href={item.to}
                    onClick={(e) => scrollToSection(item, true, e)}
                    className={`flex items-center gap-1 px-4 py-2 text-sm font-medium transition ${item.label === 'Contact Us'
                        ? 'bg-[#163f58] text-white hover:bg-[#3ab9ce] rounded-lg !px-6 shadow-sm'
                        : isActive
                          ? 'text-primary'
                          : 'text-slate-700 hover:text-primary'
                      }`}
                  >
                    {item.label}
                  </a>
                )
              })}
            </nav>

            {/* Mobile Menu Button */}
            <button
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className="lg:hidden p-2 text-slate-600 hover:text-primary transition"
              aria-label="Toggle menu"
            >
              <svg
                className="w-6 h-6"
                fill="none"
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth="2"
                viewBox="0 0 24 24"
                stroke="currentColor"
              >
                {isMobileMenuOpen ? (
                  <path d="M6 18L18 6M6 6l12 12" />
                ) : (
                  <path d="M4 6h16M4 12h16M4 18h16" />
                )}
              </svg>
            </button>
          </div>

          {/* Mobile Navigation */}
          <AnimatePresence>
            {isMobileMenuOpen && (
              <motion.nav
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: 'auto' }}
                exit={{ opacity: 0, height: 0 }}
                className="lg:hidden pb-4 space-y-1"
              >
                {navItems.map((item) => {
                  const isActive = (item.isPage && item.to && location.pathname === item.to) ||
                    (!item.isPage && item.to && location.pathname === '/' && (activeSection === item.to || window.location.hash === item.to))

                  if (item.hasDropdown) {
                    const isDropdownActive = item.dropdownItems.some(subItem => location.pathname === subItem.to)
                    return (
                      <div key={item.label} className="flex flex-col">
                        <button
                          onClick={() => setOpenDropdown(openDropdown === item.label ? null : item.label)}
                          className={`flex items-center justify-between px-4 py-2 rounded-lg transition ${isDropdownActive ? 'text-primary font-semibold' : 'text-slate-600 hover:bg-slate-100'}`}
                        >
                          {item.label}
                          <svg className={`w-4 h-4 transition-transform ${openDropdown === item.label ? 'rotate-180' : ''}`} fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 9l-7 7-7-7" /></svg>
                        </button>
                        <AnimatePresence>
                          {openDropdown === item.label && (
                            <motion.div
                              initial={{ height: 0, opacity: 0 }}
                              animate={{ height: 'auto', opacity: 1 }}
                              exit={{ height: 0, opacity: 0 }}
                              className="overflow-hidden flex flex-col pl-4 mt-1 space-y-1"
                            >
                              {item.dropdownItems.map((subItem) => (
                                <Link
                                  key={subItem.to}
                                  to={subItem.to}
                                  className={`flex items-center px-4 py-2 rounded-lg text-sm transition ${location.pathname === subItem.to ? 'bg-primary text-white font-semibold' : 'text-slate-600 hover:bg-slate-100'}`}
                                  onClick={() => setIsMobileMenuOpen(false)}
                                >
                                  {subItem.label}
                                </Link>
                              ))}
                            </motion.div>
                          )}
                        </AnimatePresence>
                      </div>
                    )
                  }

                  if (item.isPage) {
                    return (
                      <Link
                        key={item.to}
                        to={item.to}
                        className={`flex items-center justify-between px-4 py-2 rounded-lg transition ${isActive
                            ? 'bg-primary text-white font-semibold'
                            : 'text-slate-600 hover:bg-slate-100'
                          }`}
                        onClick={() => setIsMobileMenuOpen(false)}
                      >
                        {item.label}
                      </Link>
                    )
                  }

                  return (
                    <a
                      key={item.to}
                      href={item.to}
                      onClick={(e) => scrollToSection(item, true, e)}
                      className={`flex items-center justify-between px-4 py-2 rounded-lg transition ${isActive
                          ? 'bg-primary text-white font-semibold'
                          : 'text-slate-600 hover:bg-slate-100'
                        }`}
                    >
                      {item.label}
                    </a>
                  )
                })}
              </motion.nav>
            )}
          </AnimatePresence>
        </div>
      </div>
    </header>
  )
}

