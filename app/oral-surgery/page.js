import BookingForm from '../../components/BookingForm'

export default function OralSurgery() {
  return (
    <main>
        <header className="page-header" style={{background: 'linear-gradient(135deg, #F3E5F5 0%, #FAF5FB 100%)'}}>
            <div className="container">
                <h1 className="page-title">Oral Surgery</h1>
                <div className="page-breadcrumb">Home / Services / Oral Surgery</div>
            </div>
        </header>

        <section className="content-section">
            <div className="container">
                <div className="content-grid">
                    <div className="content-body">
                        <h2>Advanced Surgical Care for Your Oral Health</h2>
                        <p>Restoration options for damaged or missing teeth. Our specialized oral surgery team manages a wide range of conditions involving the teeth and jaws. From wisdom tooth extractions to complex bone grafting and jaw realignment, we perform procedures with precision and care to ensure your comfort and safety.</p>
                        
                        {/* eslint-disable-next-line @next/next/no-img-element */}
                        <img src="/assets/images/hero-dentist.png" alt="Oral Surgery" className="service-image" />

                        <h2>Common Procedures</h2>
                        <ul className="feature-list">
                            <li>
                                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" style={{color: '#AB47BC'}}><polyline points="20 6 9 17 4 12"></polyline></svg>
                                Wisdom teeth removal
                            </li>
                            <li>
                                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" style={{color: '#AB47BC'}}><polyline points="20 6 9 17 4 12"></polyline></svg>
                                Dental implant placement
                            </li>
                            <li>
                                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" style={{color: '#AB47BC'}}><polyline points="20 6 9 17 4 12"></polyline></svg>
                                Bone grafting and sinus lifts
                            </li>
                            <li>
                                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" style={{color: '#AB47BC'}}><polyline points="20 6 9 17 4 12"></polyline></svg>
                                Corrective jaw surgery
                            </li>
                        </ul>

                        <h2>Patient Comfort</h2>
                        <p>We understand that surgery can be stressful. That&apos;s why we offer various sedation options and dedicated post-operative care monitoring to make your experience as smooth and pain-free as possible.</p>
                    </div>

                    <aside className="sidebar">
                        <BookingForm selectedService="Oral Surgery" />
                    </aside>
                </div>
            </div>
        </section>
    </main>
  )
}
