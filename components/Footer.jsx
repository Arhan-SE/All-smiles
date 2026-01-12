export default function Footer() {
  return (
    <footer className="footer">
        <div className="container">
            <div className="footer-main">
                <div className="footer-brand">
                    <div className="footer-logo">
                        <img src="/assets/images/logo.png" alt="All Smiles Logo" style={{ height: '32px', width: 'auto' }} />
                        <span className="logo-text">All Smiles</span>
                    </div>
                    <p className="footer-tagline">Excellence in dental care made easy.</p>
                </div>
                
                <div className="footer-nav">
                    <div className="footer-nav-col">
                        <h4 className="footer-nav-title">Services</h4>
                        <ul className="footer-nav-list">
                            <li><a href="#" className="footer-nav-link">Teeth Whitening</a></li>
                            <li><a href="#" className="footer-nav-link">Dental Implants</a></li>
                            <li><a href="#" className="footer-nav-link">Orthodontics</a></li>
                            <li><a href="#" className="footer-nav-link">Oral Surgery</a></li>
                            <li><a href="#" className="footer-nav-link">Emergency Care</a></li>
                            <li><a href="#" className="footer-nav-link">Checkups</a></li>
                        </ul>
                    </div>
                    
                    <div className="footer-nav-col">
                        <h4 className="footer-nav-title">Clinic</h4>
                        <ul className="footer-nav-list">
                            <li><a href="#" className="footer-nav-link">About Us</a></li>
                            <li><a href="#" className="footer-nav-link">Our Team</a></li>
                            <li><a href="#" className="footer-nav-link">Blog</a></li>
                            <li><a href="#" className="footer-nav-link">Careers</a></li>
                            <li><a href="#" className="footer-nav-link">Contact</a></li>
                            <li><a href="#" className="footer-nav-link">Privacy</a></li>
                        </ul>
                    </div>
                    
                    <div className="footer-nav-col">
                        <h4 className="footer-nav-title">Resources</h4>
                        <ul className="footer-nav-list">
                            <li><a href="#" className="footer-nav-link">Patient Portal</a></li>
                            <li><a href="#" className="footer-nav-link">New Patients</a></li>
                            <li><a href="#" className="footer-nav-link">Insurance</a></li>
                            <li><a href="#" className="footer-nav-link">FAQs</a></li>
                        </ul>
                    </div>
                    
                    <div className="footer-nav-col">
                        <h4 className="footer-nav-title">Social</h4>
                        <ul className="footer-nav-list">
                            <li><a href="#" className="footer-nav-link">Twitter</a></li>
                            <li><a href="#" className="footer-nav-link">Instagram</a></li>
                            <li><a href="#" className="footer-nav-link">LinkedIn</a></li>
                            <li><a href="#" className="footer-nav-link">Facebook</a></li>
                        </ul>
                    </div>
                </div>
            </div>
            
            <div className="footer-divider"></div>
            
            <div className="footer-bottom">
                <p className="footer-copyright">© 2024 All Smiles Dental Clinic. All rights reserved.</p>
                <div className="footer-legal">
                    <a href="#" className="footer-nav-link">Terms and Conditions</a>
                    <a href="#" className="footer-nav-link">Privacy Policy</a>
                </div>
            </div>
        </div>
    </footer>
  )
}
