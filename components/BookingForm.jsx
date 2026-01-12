"use client"

export default function BookingForm({ selectedService }) {
  return (
    <div className="sidebar-card">
        <h3 className="sidebar-title">Book Function</h3>
        <form className="booking-form" onSubmit={(e) => e.preventDefault()}>
            <input type="text" placeholder="Your Name" required />
            <input type="tel" placeholder="Phone Number" required />
            <select defaultValue={selectedService}>
                <option value="Teeth Whitening">Teeth Whitening</option>
                <option value="Dental Implant">Dental Implant</option>
                <option value="Restorative Dentistry">Restorative Dentistry</option>
                <option value="Oral Surgery">Oral Surgery</option>
            </select>
            <textarea rows="4" placeholder="Message or Preferred Date"></textarea>
            <button type="submit" className="cta-button" style={{width: '100%'}}>Request Appointment</button>
        </form>
        <style jsx>{`
            .sidebar-card {
                background: white;
                padding: 32px;
                border-radius: 24px;
                box-shadow: 0 4px 20px rgba(0,0,0,0.05);
                position: sticky;
                top: 120px;
            }
            .sidebar-title {
                font-family: var(--font-secondary);
                font-size: 1.5rem;
                margin-bottom: 24px;
                font-weight: 700;
            }
            .booking-form input, .booking-form select, .booking-form textarea {
                width: 100%;
                padding: 12px 16px;
                margin-bottom: 16px;
                border: 1px solid #E5E5E5;
                border-radius: 12px;
                font-family: var(--font-primary);
                font-size: 1rem;
            }
            .booking-form button {
                width: 100%;
            }
        `}</style>
    </div>
  )
}
