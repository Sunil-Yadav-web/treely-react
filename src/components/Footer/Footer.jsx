import './Footer.css'
import {
  FaLeaf,
  FaFacebookF,
  FaTwitter,
  FaInstagram,
  FaLinkedinIn,
  FaPhoneAlt,
  FaEnvelope,
  FaMapMarkerAlt,
} from 'react-icons/fa'

const Footer = () => {
  return (
    <div className="footer">
      <div className="footer-container">
        <div className="footer-col">
          <div className="footer-logo">
            <FaLeaf />
            <h2>Treely</h2>
          </div>

          <p>
            We create beautiful landscapes, gardens, and outdoor spaces with
            creativity, quality, and sustainability.
          </p>

          <div className="footer-social">
            <a href="#">
              <FaFacebookF />
            </a>

            <a href="#">
              <FaTwitter />
            </a>

            <a href="#">
              <FaInstagram />
            </a>

            <a href="#">
              <FaLinkedinIn />
            </a>
          </div>
        </div>

        {/* Quick Links */}
        <div className="footer-col">
          <h3>Quick Links</h3>

          <ul>
            <li>
              <a href="/">Home</a>
            </li>
            <li>
              <a href="/">About</a>
            </li>
            <li>
              <a href="/">Services</a>
            </li>
            <li>
              <a href="/">Projects</a>
            </li>
            <li>
              <a href="/">Team</a>
            </li>
            <li>
              <a href="/">Contact</a>
            </li>
          </ul>
        </div>

        {/* Services */}
        <div className="footer-col">
          <h3>Services</h3>

          <ul>
            <li>Garden Design</li>
            <li>Landscape Planning</li>
            <li>Lawn Care</li>
            <li>Tree Plantation</li>
            <li>Irrigation</li>
            <li>Garden Maintenance</li>
          </ul>
        </div>

        {/* Contact */}
        <div className="footer-col">
          <h3>Contact Info</h3>

          <div className="footer-contact">
            <p>
              <FaPhoneAlt />
              +91 9559266001
            </p>

            <p>
              <FaEnvelope />
              sunilyadav1998jan@gmail.com
            </p>

            <p>
              <FaMapMarkerAlt />
              Azamgarh, UP, India
            </p>
          </div>
        </div>
      </div>

      <div className="footer-bottom">
        <p>© {new Date().getFullYear()} sunil. All Rights Reserved.</p>
      </div>
    </div>
  )
}

export default Footer
