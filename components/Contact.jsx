"use client"
import { useState } from 'react'

export default function Contact() {
  const [formData, setFormData] = useState({
      name: '',
      email: '',
      phone: '',
      message: ''
  })

  const handleChange = (e) => {
      setFormData({
          ...formData,
          [e.target.name]: e.target.value
      })
  }

  const handleSubmit = (e) => {
      e.preventDefault();
      alert('Thank you for contacting us! We will get back to you soon.');
      setFormData({ name: '', email: '', phone: '', message: '' });
  }

  return (
    <section className="contact-section" id="contact">
        <div className="container">
            <h2 className="section-title text-center mb-12">Get in Touch</h2>
            <div className="contact-content-grid">
                <div className="contact-info">
                    <p className="contact-intro">Have questions or ready to schedule your appointment? We&apos;d love to hear from you!</p>
                    <div className="contact-details">
                        <div className="contact-item">
                            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#7FD8BE" strokeWidth="2">
                                <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"/>
                            </svg>
                            <span>+1 (555) 123-4567</span>
                        </div>
                        <div className="contact-item">
                            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#7FD8BE" strokeWidth="2">
                                <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"/>
                                <polyline points="22,6 12,13 2,6"/>
                            </svg>
                            <span>contact@allsmilesdental.com</span>
                        </div>
                        <div className="contact-item">
                            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#7FD8BE" strokeWidth="2">
                                <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"/>
                                <circle cx="12" cy="10" r="3"/>
                            </svg>
                            <span>123 Dental Street, Suite 100<br/>Healthcare City, HC 12345</span>
                        </div>
                    </div>
                </div>
                
                <div className="contact-form-wrapper">
                    <form className="contact-form" onSubmit={handleSubmit}>
                        <div className="form-group">
                            <label htmlFor="name">Full Name</label>
                            <input 
                                type="text" 
                                id="name" 
                                name="name" 
                                value={formData.name} 
                                onChange={handleChange} 
                                required 
                                className="form-input"
                            />
                        </div>
                        <div className="form-group">
                            <label htmlFor="email">Email Address</label>
                            <input 
                                type="email" 
                                id="email" 
                                name="email" 
                                value={formData.email} 
                                onChange={handleChange} 
                                required 
                                className="form-input"
                            />
                        </div>
                        <div className="form-group">
                            <label htmlFor="phone">Phone Number (Optional)</label>
                            <input 
                                type="tel" 
                                id="phone" 
                                name="phone" 
                                value={formData.phone} 
                                onChange={handleChange} 
                                className="form-input"
                            />
                        </div>
                        <div className="form-group">
                            <label htmlFor="message">Message</label>
                            <textarea 
                                id="message" 
                                name="message" 
                                value={formData.message} 
                                onChange={handleChange} 
                                required 
                                rows="4" 
                                className="form-input"
                            ></textarea>
                        </div>
                        <button type="submit" className="cta-button w-full">Send Message</button>
                    </form>
                </div>
            </div>
        </div>
        <style jsx>{`
            .contact-content-grid {
                display: grid;
                grid-template-columns: 1fr 1fr;
                gap: 4rem;
                align-items: start;
            }
            .contact-intro {
                font-size: 1.125rem;
                color: var(--gray-600);
                margin-bottom: 2rem;
                line-height: 1.6;
            }
            .text-center { text-align: center; }
            .mb-12 { margin-bottom: 3rem; }
            .w-full { width: 100%; }
            
            .contact-form-wrapper {
                background: var(--white);
                padding: 2rem;
                border-radius: var(--radius-xl);
                box-shadow: var(--shadow-md);
            }
            .form-group {
                margin-bottom: 1.5rem;
            }
            .form-group label {
                display: block;
                margin-bottom: 0.5rem;
                font-weight: 500;
                color: var(--dark);
            }
            .form-input {
                width: 100%;
                padding: 0.75rem 1rem;
                border: 1px solid var(--gray-300);
                border-radius: var(--radius-md);
                font-family: var(--font-primary);
                font-size: 1rem;
                transition: border-color 0.2s, box-shadow 0.2s;
            }
            .form-input:focus {
                outline: none;
                border-color: var(--primary-mint);
                box-shadow: 0 0 0 3px rgba(127, 216, 190, 0.2);
            }

            @media (max-width: 768px) {
                .contact-content-grid {
                    grid-template-columns: 1fr;
                    gap: 2rem;
                }
            }
        `}</style>
    </section>
  )
}
