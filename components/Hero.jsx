"use client"
import { useEffect } from 'react'
import Link from 'next/link'

export default function Hero() {
  useEffect(() => {
    const handleScroll = () => {
      const heroDecorations = document.querySelectorAll('.deco-circle');
      const scrolled = window.pageYOffset;
      
      heroDecorations.forEach((deco, index) => {
          const speed = 0.5 + (index * 0.2);
          const yPos = -(scrolled * speed);
          deco.style.transform = `translateY(${yPos}px)`;
      });
    }
    
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  return (
    <section className="hero" id="home">
        <div className="container">
            <div className="hero-content">
                <div className="hero-left">
                    <span className="hero-tag">Happy Dental</span>
                    <h1 className="hero-title">
                        Your Smile's<br/>
                        Trusted <span className="highlight">Care</span>
                    </h1>
                    <p className="hero-description">
                        Whether it's a routine visit or a complex procedure, our skilled team ensures your smile stays bright and healthy.
                    </p>
                    <div className="hero-cta">
                        <Link href="/book" className="btn btn-primary">Book Online</Link>
                        <button className="btn btn-secondary" onClick={() => alert('Video call booking feature coming soon!')}>
                            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                                <path d="M23 7l-7 5 7 5V7z"/>
                                <rect x="1" y="5" width="15" height="14" rx="2" ry="2"/>
                            </svg>
                            Video Call
                        </button>
                    </div>
                    <div className="clients-badge">
                        <div className="client-avatars">
                            <div className="avatar"></div>
                            <div className="avatar"></div>
                            <div className="avatar"></div>
                        </div>
                        <div className="client-info">
                            <strong>25k+</strong>
                            <span>Clients</span>
                        </div>
                    </div>
                </div>
                <div className="hero-right">
                    <div className="hero-image-container">
                        {/* eslint-disable-next-line @next/next/no-img-element */}
                        <img src="/assets/images/hero-dentist.png" alt="Professional Dentist" className="hero-image" />
                        <div className="hero-badge badge-1">
                            <svg width="24" height="24" viewBox="0 0 24 24" fill="#7FD8BE">
                                <path d="M12 2L15.09 8.26L22 9.27L17 14.14L18.18 21.02L12 17.77L5.82 21.02L7 14.14L2 9.27L8.91 8.26L12 2Z"/>
                            </svg>
                            <div>
                                <strong>No 1</strong>
                                <small>Top Rated Clinic</small>
                            </div>
                        </div>
                        <div className="hero-badge badge-2">
                            <svg width="24" height="24" viewBox="0 0 24 24" fill="#7FD8BE">
                                <path d="M20 8C18.5 8 17 9 16 10.5C15.5 11.5 15.5 12.5 15.5 13.5V16C15.5 17 15 17.5 14 18C12 19 11 21 11 23.5C11 27 13.5 30 17 31"/>
                            </svg>
                            <div>
                                <strong>All Smiles</strong>
                                <small>Dental Care Clinic</small>
                            </div>
                        </div>
                        <div className="hero-decorations">
                            <svg className="deco-1" width="100" height="100" viewBox="0 0 100 100">
                                <path d="M10 50 Q 30 10, 50 50 T 90 50" stroke="#7FD8BE" strokeWidth="2" fill="none" opacity="0.3"/>
                            </svg>
                            <div className="deco-circle deco-2"></div>
                            <div className="deco-circle deco-3"></div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    </section>
  )
}
