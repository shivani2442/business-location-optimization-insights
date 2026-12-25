import { Link } from 'react-router-dom';
import '../../stylesheets/footer.css';

const Footer = () => (
    <footer>
        <div className="footer-wrapper">
            <div className="footer-grider">
                <div className="footer-columns">
                    <p className="heading">Business Location Optimization Insights</p>
                    <p className="footerDesc">Explore restaurant locations, nearby competition, and review sentiment.</p>
                </div>
                <div className="footer-columns footer-links">
                    <p className="heading">Explore</p>
                    <Link className="footerLinks" to="/">Home</Link>
                    <Link className="footerLinks" to="/about">About</Link>
                    <Link className="footerLinks" to="/collect-data">Location analysis</Link>
                </div>
                <div className="footer-columns">
                    <p className="heading">Project</p>
                    <a className="footerLinks" href="https://github.com/shivani2442/business-location-optimization-insights">GitHub repository</a>
                </div>
            </div>
        </div>
    </footer>
);
export default Footer;
