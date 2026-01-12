"use client"
import useScrollAnimation from '../hooks/useScrollAnimation'

export default function Doctors() {
  useScrollAnimation('.doctor-card')
  return (
    <section className="doctors-section" id="doctors">
        <div className="container">
            <div className="section-header">
                <h2 className="section-title">Qualified Doctors</h2>
            </div>
            <div className="doctors-grid">
                <div className="doctor-card animate-on-scroll">
                    <div className="doctor-image-placeholder">
                        <img src="/doctors/doctor1.png" alt="Dr. Sarah Johnson" style={{width: '100%', height: '100%', objectFit: 'cover'}} />
                    </div>
                    <h3 className="doctor-name">Dr. Sarah Johnson</h3>
                    <p className="doctor-specialty">Orthodontist</p>
                </div>
                <div className="doctor-card animate-on-scroll">
                    <div className="doctor-image-placeholder">
                        <img src="/doctors/doctor2.png" alt="Dr. Michael Chen" style={{width: '100%', height: '100%', objectFit: 'cover'}} />
                    </div>
                    <h3 className="doctor-name">Dr. Michael Chen</h3>
                    <p className="doctor-specialty">Periodontist</p>
                </div>
                <div className="doctor-card animate-on-scroll">
                    <div className="doctor-image-placeholder">
                        <img src="/doctors/doctor3.png" alt="Dr. Emily Brown" style={{width: '100%', height: '100%', objectFit: 'cover'}} />
                    </div>
                    <h3 className="doctor-name">Dr. Emily Brown</h3>
                    <p className="doctor-specialty">Oral Surgeon</p>
                </div>
            </div>
            <div className="view-all">
                <a href="#" className="view-all-link">View All →</a>
            </div>
        </div>
    </section>
  )
}
