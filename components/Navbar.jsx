"use client"
import Link from 'next/link'
import { useState, useEffect } from 'react'
import { usePathname } from 'next/navigation'

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)
  const pathname = usePathname()

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50)
    }

    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  const toggleMobileMenu = () => {
    setMobileMenuOpen(!mobileMenuOpen)
  }

  const handleNavClick = (e, id) => {
    const isHomePage = pathname === '/'
    
    if (isHomePage && id) {
      e.preventDefault()
      const element = document.getElementById(id)
      if (element) {
        setMobileMenuOpen(false)
        const offset = 80 // Navbar height
        const bodyRect = document.body.getBoundingClientRect().top
        const elementRect = element.getBoundingClientRect().top
        const elementPosition = elementRect - bodyRect
        const offsetPosition = elementPosition - offset

        window.scrollTo({
          top: offsetPosition,
          behavior: 'smooth'
        })
      }
    }
  }

  return (
    <nav className={`navbar ${scrolled ? 'scrolled' : ''}`} id="navbar">
        <div className="container">
            <div className="nav-content">
                <Link href="/" className="logo">
                    <img src="/assets/images/logo.png" alt="All Smiles Logo" style={{ height: '40px', width: 'auto' }} />
                    <span className="logo-text">All Smiles</span>
                </Link>
                <ul className={`nav-menu ${mobileMenuOpen ? 'active' : ''}`} id="navMenu">
                    <li>
                      <Link href="/" className="nav-link" onClick={() => setMobileMenuOpen(false)}>Home</Link>
                    </li>
                    <li>
                      <Link href="/#services" className="nav-link" onClick={(e) => handleNavClick(e, 'services')}>Services</Link>
                    </li>
                    <li>
                      <Link href="/about" className="nav-link" onClick={() => setMobileMenuOpen(false)}>About Us</Link>
                    </li>
                    <li>
                      <Link href="/#doctors" className="nav-link" onClick={(e) => handleNavClick(e, 'doctors')}>Doctors</Link>
                    </li>
                    <li>
                      <Link href="/#contact" className="nav-link" onClick={(e) => handleNavClick(e, 'contact')}>Contact</Link>
                    </li>
                </ul>
                <Link href="/book" className="cta-button" onClick={() => setMobileMenuOpen(false)}>Get Started</Link>
                <button className="mobile-toggle" id="mobileToggle" onClick={toggleMobileMenu}>
                    <span></span>
                    <span></span>
                    <span></span>
                </button>
            </div>
        </div>
        <style jsx>{`
          @media (max-width: 768px) {
            .nav-menu.active {
                display: flex;
                flex-direction: column;
                position: absolute;
                top: 100%;
                left: 0;
                right: 0;
                background: rgba(255, 255, 255, 0.98);
                padding: 2rem;
                box-shadow: 0 4px 6px -1px rgba(0, 0, 0, 0.1);
                animation: slideDown 0.3s ease-out;
            }
            @keyframes slideDown {
              from { opacity: 0; transform: translateY(-10px); }
              to { opacity: 1; transform: translateY(0); }
            }
          }
        `}</style>
    </nav>
  )
}
