import "./About.css";
import { motion } from "motion/react";
import {
  FaLeaf,
  FaSeedling,
  FaTree,
  FaAward,
  FaArrowRight,
} from "react-icons/fa";

const About = () => {
  return (
    <section className="about section">
      <div className="about-container">
        <motion.div
          className="about-image"
          initial={{ opacity: 0, x: -80 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
        >
          <img
            src="https://images.unsplash.com/photo-1598902108854-10e335adac99?w=800"
            alt="Garden"
          />

          <div className="experience">
            <h2>10+</h2>
            <p>Years Experience</p>
          </div>
        </motion.div>
        
        <motion.div
          className="about-content"
          initial={{ opacity: 0, x: 80 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
        >
          <span className="section-subtitle">ABOUT US</span>

          <h2>
            Creating Beautiful Gardens &
            <br />
            Outdoor Living Spaces
          </h2>

          <p>
            We provide professional landscaping, gardening, and maintenance
            services that transform outdoor spaces into beautiful, functional,
            and eco-friendly environments.
          </p>

          <div className="feature-list">
            <div>
              <FaLeaf />
              <span>Eco-Friendly Solutions</span>
            </div>

            <div>
              <FaSeedling />
              <span>Expert Garden Care</span>
            </div>

            <div>
              <FaTree />
              <span>Landscape Design</span>
            </div>

            <div>
              <FaAward />
              <span>Certified Professionals</span>
            </div>
          </div>

          <motion.button
            className="about-btn"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            Read More <FaArrowRight />
          </motion.button>
        </motion.div>
      </div>
    </section>
  );
};

export default About