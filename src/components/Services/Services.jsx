import "./Services.css";
import { motion } from "motion/react";
import {
  FaLeaf,
  FaTree,
  FaSeedling,
  FaWater,
  FaTractor,
  FaMountain,
  FaArrowRight,
} from "react-icons/fa";

const services = [
  {
    id: 1,
    icon: <FaLeaf />,
    title: "Garden Design",
    desc: "Creative and modern garden designs tailored to your outdoor space.",
  },
  {
    id: 2,
    icon: <FaTree />,
    title: "Tree Plantation",
    desc: "Healthy tree plantation with long-term maintenance solutions.",
  },
  {
    id: 3,
    icon: <FaSeedling />,
    title: "Lawn Care",
    desc: "Professional lawn mowing, fertilization, and seasonal maintenance.",
  },
  {
    id: 4,
    icon: <FaWater />,
    title: "Irrigation",
    desc: "Smart irrigation systems to keep your garden healthy year-round.",
  },
  {
    id: 5,
    icon: <FaTractor />,
    title: "Garden Maintenance",
    desc: "Regular pruning, trimming, cleaning, and complete garden care.",
  },
  {
    id: 6,
    icon: <FaMountain />,
    title: "Landscape Planning",
    desc: "Beautiful landscape planning for homes, villas, and commercial sites.",
  },
];

const Services = () => {
  return (
    <section className="services section">
      <div className="services-container">
        <div className="section-heading">
          <span>OUR SERVICES</span>
          <h2>Professional Landscaping Solutions</h2>
          <p>
            We offer complete landscaping and gardening services with quality,
            creativity, and sustainability.
          </p>
        </div>

        <div className="services-grid">
          {services.map((service, index) => (
            <motion.div
              key={service.id}
              className="service-card"
              initial={{ opacity: 0, y: 80 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{
                duration: 0.5,
                delay: index * 0.1,
              }}
              viewport={{ once: true }}
              whileHover={{
                y: -10,
              }}
            >
              <div className="service-icon">{service.icon}</div>

              <h3>{service.title}</h3>

              <p>{service.desc}</p>

              <button className="service-btn">
                Read More
                <FaArrowRight />
              </button>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default Services