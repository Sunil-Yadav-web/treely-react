import './Team.css'
import { motion } from 'motion/react'
import {
  FaFacebookF,
  FaTwitter,
  FaInstagram,
  FaLinkedinIn,
} from 'react-icons/fa'

const teamMembers = [
  {
    id: 1,
    image: 'https://randomuser.me/api/portraits/men/32.jpg',
    name: 'James Anderson',
    designation: 'Landscape Designer',
  },
  {
    id: 2,
    image: 'https://randomuser.me/api/portraits/women/44.jpg',
    name: 'Sophia Carter',
    designation: 'Garden Specialist',
  },
  {
    id: 4,
    image: 'https://randomuser.me/api/portraits/women/68.jpg',
    name: 'Emma Wilson',
    designation: 'Plant Expert',
  },
]

const Team = () => {
  return (
    <section className="team section">
      <div className="team-container">
        <div className="section-heading">
          <span>OUR TEAM</span>
          <h2>Meet Our Expert Gardeners</h2>
          <p>
            Our experienced team is dedicated to creating and maintaining
            beautiful outdoor spaces for every client.
          </p>
        </div>

        <div className="team-grid">
          {teamMembers.map((member, index) => (
            <motion.div
              className="team-card"
              key={member.id}
              initial={{ opacity: 0, y: 80 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{
                duration: 0.6,
                delay: index * 0.15,
              }}
              viewport={{ once: true }}
            >
              <div className="team-image">
                <img src={member.image} alt={member.name} />

                <div className="team-social">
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

              <div className="team-content">
                <h3>{member.name}</h3>
                <p>{member.designation}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default Team
