"use client"
import { useEffect, useRef } from 'react'

export default function Stats() {
  const statsRef = useRef(null)

  useEffect(() => {
    const observerOptions = {
        root: null,
        rootMargin: '0px',
        threshold: 0.2
    };

    const animateCounter = (element) => {
        const target = parseInt(element.getAttribute('data-target'));
        const duration = 2000; 
        const increment = target / (duration / 16); 
        let current = 0;
        
        const updateCounter = () => {
            current += increment;
            if (current < target) {
                element.textContent = Math.floor(current);
                requestAnimationFrame(updateCounter);
            } else {
                element.textContent = target;
            }
        };
        updateCounter();
    }

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('fade-in');
                const counters = entry.target.querySelectorAll('.stat-number');
                counters.forEach(counter => {
                    if (!counter.classList.contains('counted')) {
                        counter.classList.add('counted');
                        animateCounter(counter);
                    }
                });
                observer.unobserve(entry.target);
            }
        });
    }, observerOptions);

    if (statsRef.current) {
        observer.observe(statsRef.current);
    }

    return () => observer.disconnect();
  }, [])

  return (
    <section className="stats-section" ref={statsRef}>
        <div className="container">
            <div className="stats-grid">
                <div className="stat-card">
                    <div className="stat-icon">
                        <svg width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="#7FD8BE" strokeWidth="2">
                            <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/>
                            <circle cx="9" cy="7" r="4"/>
                            <path d="M23 21v-2a4 4 0 0 0-3-3.87"/>
                            <path d="M16 3.13a4 4 0 0 1 0 7.75"/>
                        </svg>
                    </div>
                    <h3 className="stat-number" data-target="99">0</h3>
                    <p className="stat-label">Client Satisfaction Rate</p>
                </div>
                <div className="stat-card">
                    <div className="stat-icon">
                        <svg width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="#7FD8BE" strokeWidth="2">
                            <circle cx="12" cy="12" r="10"/>
                            <path d="M8 14s1.5 2 4 2 4-2 4-2"/>
                            <line x1="9" y1="9" x2="9.01" y2="9"/>
                            <line x1="15" y1="9" x2="15.01" y2="9"/>
                        </svg>
                    </div>
                    <h3 className="stat-number" data-target="32">0</h3>
                    <p className="stat-label">Happy Patients Served in Last 5 Years</p>
                </div>
                <div className="stat-card">
                    <div className="stat-icon">
                        <svg width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="#7FD8BE" strokeWidth="2">
                            <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"/>
                            <polyline points="22 4 12 14.01 9 11.01"/>
                        </svg>
                    </div>
                    <h3 className="stat-number" data-target="25">0</h3>
                    <p className="stat-label">Years of Excellence Dental Care</p>
                </div>
            </div>
        </div>
    </section>
  )
}
