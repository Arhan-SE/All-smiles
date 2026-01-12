"use client"
import Link from 'next/link'
import useScrollAnimation from '../hooks/useScrollAnimation'

export default function Services() {
  useScrollAnimation('.service-card')
  return (
    <section className="services-section" id="services">
        <div className="container">
            <div className="section-header">
                <h2 className="section-title">Trusted Dental Services for<br/>the Whole <span className="highlight-italic">Family</span></h2>
            </div>
            <div className="services-grid">
                <Link href="/teeth-whitening" className="service-card animate-on-scroll" style={{cursor: 'pointer'}}>
                    <div className="service-icon">
                        <svg width="48" height="48" viewBox="0 0 48 48" fill="none">
                            <circle cx="24" cy="24" r="22" fill="#E8F5F2"/>
                            <path d="M24 14C22 14 20 15.5 19 17.5C18.5 18.8 18.5 20 18.5 21.5V25C18.5 26.5 17.5 27.5 16 28.5C13.5 30 12 33 12 36.5C12 41.5 16 46 21 47.5C22.5 48 23.5 48.5 24 48.5" fill="#7FD8BE"/>
                            <path d="M24 14C26 14 28 15.5 29 17.5C29.5 18.8 29.5 20 29.5 21.5V25C29.5 26.5 30.5 27.5 32 28.5C34.5 30 36 33 36 36.5C36 41.5 32 46 27 47.5C25.5 48 24.5 48.5 24 48.5" fill="#7FD8BE" opacity="0.6"/>
                        </svg>
                    </div>
                    <h3 className="service-title">Teeth Whitening</h3>
                    <p className="service-description">Cosmetic treatment to enhance the whiteness of teeth</p>
                    <span className="service-link">
                        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                            <line x1="7" y1="17" x2="17" y2="7"/>
                            <polyline points="7 7 17 7 17 17"/>
                        </svg>
                    </span>
                </Link>
                <Link href="/dental-implant" className="service-card animate-on-scroll" style={{cursor: 'pointer'}}>
                    <div className="service-icon pink">
                        <svg width="48" height="48" viewBox="0 0 48 48" fill="none">
                            <circle cx="24" cy="24" r="22" fill="#FFE8F0"/>
                            <path d="M24 16L26 22L32 23L28 27L29 33L24 30L19 33L20 27L16 23L22 22L24 16Z" fill="#FF6B9D"/>
                        </svg>
                    </div>
                    <h3 className="service-title">Dental Implant</h3>
                    <p className="service-description">Surgical placement of artificial tooth roots</p>
                    <span className="service-link">
                        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                            <line x1="7" y1="17" x2="17" y2="7"/>
                            <polyline points="7 7 17 7 17 17"/>
                        </svg>
                    </span>
                </Link>
                <Link href="/restorative-dentistry" className="service-card animate-on-scroll" style={{cursor: 'pointer'}}>
                    <div className="service-icon green">
                        <svg width="48" height="48" viewBox="0 0 48 48" fill="none">
                            <circle cx="24" cy="24" r="22" fill="#E8F5E9"/>
                            <rect x="18" y="16" width="12" height="16" rx="2" fill="#66BB6A"/>
                            <path d="M21 20h6M21 24h6M21 28h6" stroke="white" strokeWidth="2" strokeLinecap="round"/>
                        </svg>
                    </div>
                    <h3 className="service-title">Restorative Dentistry</h3>
                    <p className="service-description">Restorative procedures to repair cavities and damaged teeth</p>
                    <span className="service-link">
                        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                            <line x1="7" y1="17" x2="17" y2="7"/>
                            <polyline points="7 7 17 7 17 17"/>
                        </svg>
                    </span>
                </Link>
                <Link href="/oral-surgery" className="service-card animate-on-scroll" style={{cursor: 'pointer'}}>
                    <div className="service-icon purple">
                        <svg width="48" height="48" viewBox="0 0 48 48" fill="none">
                            <circle cx="24" cy="24" r="22" fill="#F3E8FF"/>
                            <circle cx="24" cy="24" r="10" fill="#9C27B0" opacity="0.8"/>
                            <circle cx="24" cy="24" r="6" fill="#CE93D8"/>
                        </svg>
                    </div>
                    <h3 className="service-title">Oral Surgery</h3>
                    <p className="service-description">Restoration options for damaged or missing teeth</p>
                    <span className="service-link">
                        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                            <line x1="7" y1="17" x2="17" y2="7"/>
                            <polyline points="7 7 17 7 17 17"/>
                        </svg>
                    </span>
                </Link>
            </div>
        </div>
    </section>
  )
}
