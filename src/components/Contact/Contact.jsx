import './Contact.css'
import { motion } from 'motion/react'
import { FaMapMarkerAlt, FaPhoneAlt, FaEnvelope, FaClock } from 'react-icons/fa'

const Contact = () => {
  return (
    <section className="contact section">
      <div className="contact-container">
        <div className="section-heading">
          <span>CONTACT US</span>
          <h2>Let's Build Your Dream Garden</h2>
          <p>
            We'd love to hear from you. Contact us for landscaping, gardening,
            and maintenance services.
          </p>
        </div>

        <div className="contact-wrapper">
          <motion.div
            className="contact-info"
            initial={{ opacity: 0, x: -60 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
          >
            <div className="info-box">
              <FaMapMarkerAlt />
              <div>
                <h4>Address</h4>
                <p>Azamgarh, UP, India</p>
              </div>
            </div>

            <div className="info-box">
              <FaPhoneAlt />
              <div>
                <h4>Phone</h4>
                <p>+91 9559266001</p>
              </div>
            </div>

            <div className="info-box">
              <FaEnvelope />
              <div>
                <h4>Email</h4>
                <p>sunilyadav1998jan@gmail.com</p>
              </div>
            </div>

            <div className="info-box">
              <FaClock />
              <div>
                <h4>Working Hours</h4>
                <p>Mon - Sat : 9:00 AM - 6:00 PM</p>
              </div>
            </div>
          </motion.div>

          <motion.div
            className="contact-form"
            initial={{ opacity: 0, x: 60 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
          >
            <form>
              <div className="input-row">
                <input type="text" id='name' name='name' placeholder="Your Name" />
                <input type="email" id='email' name='email' placeholder="Email Address" />
              </div>

              <input type="text" id='subject' name='subject'  placeholder="Subject" />

              <textarea rows="6" id='message' name='message' placeholder="Write Your Message"></textarea>

              <button type="submit">Send Message</button>
            </form>
          </motion.div>
        </div>
      </div>
    </section>
  )
}

export default Contact
