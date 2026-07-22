import './Projects.css'
import { motion } from 'motion/react'
import { FaArrowRight } from 'react-icons/fa'

const projects = [
  {
    id: 1,
    image: 'https://images.unsplash.com/photo-1501004318641-b39e6451bec6?w=800',
    category: 'Landscape',
    title: 'Modern Garden Design',
  },
  {
    id: 2,
    image: 'https://images.unsplash.com/photo-1466692476868-aef1dfb1e735?w=800',
    category: 'Plantation',
    title: 'Green Backyard',
  },
  {
    id: 3,
    image: 'https://images.unsplash.com/photo-1460533893735-45cea2212645?w=800',
    category: 'Maintenance',
    title: 'Luxury Lawn Care',
  },
  {
    id: 4,
    image: 'https://images.unsplash.com/photo-1473448912268-2022ce9509d8?w=800',
    category: 'Outdoor',
    title: 'Garden Renovation',
  },
  {
  id: 5,
  image: "https://images.unsplash.com/photo-1490750967868-88aa4486c946?w=800",
  category: "Garden Care",
  title: "Luxury Flower Garden",
},
{
  id: 6,
  image: "https://images.unsplash.com/photo-1466692476868-aef1dfb1e735?w=800",
  category: "Landscape",
  title: "Modern Backyard Design",
},
]

const Projects = () => {
  return (
    <section className="projects section">
      <div className="project-container">
        <div className="section-heading">
          <span>OUR PROJECTS</span>
          <h2>Recent Landscaping Projects</h2>
          <p>Discover some of our recent landscaping and gardening work.</p>
        </div>

        <div className="projects-grid">
          {projects.map((project, index) => (
            <motion.div
              key={project.id}
              className="project-card"
              initial={{ opacity: 0, y: 80 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{
                duration: 0.6,
                delay: index * 0.2,
              }}
              viewport={{ once: true }}
            >
              <img src={project.image} alt={project.title} />

              <div className="project-overlay">
                <span>{project.category}</span>

                <h3>{project.title}</h3>

                <button>
                  <FaArrowRight />
                </button>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default Projects
