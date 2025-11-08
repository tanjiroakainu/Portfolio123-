import { useState } from 'react'
import { motion } from 'framer-motion'
import { FaExternalLinkAlt } from 'react-icons/fa'

interface Project {
  title: string
  url: string
  category: string
}

const Projects = () => {
  const [selectedCategory, setSelectedCategory] = useState<string>('All')
  
  const projects: Project[] = [
    { title: 'AI System', url: 'https://ai-system-2p7u.vercel.app/', category: 'AI/ML' },
    { title: 'Halloween Portfolio', url: 'https://halloween-portfolio-devram.vercel.app/', category: 'Portfolio' },
    { title: 'AI System 123', url: 'https://ai-system123.vercel.app/', category: 'AI/ML' },
    { title: 'Lab Test System', url: 'https://labtestsystem.vercel.app/', category: 'Healthcare' },
    { title: '8 Roles Base System', url: 'https://8-roles-base-system.vercel.app/', category: 'Management' },
    { title: 'Enter The Blood Harvest', url: 'https://enter-the-blood-harvest.vercel.app/', category: 'Game' },
    { title: 'Cultural Map Journey', url: 'https://cultural-map-journeyv1.vercel.app/', category: 'Travel' },
    { title: 'Scaling System', url: 'https://scaling23456.vercel.app/', category: 'Business' },
    { title: 'Dev Ram Portfolio', url: 'https://dev-ram-portfolio.vercel.app/', category: 'Portfolio' },
    { title: 'Raminder Services', url: 'https://raminder-services.vercel.app/about', category: 'Services' },
    { title: 'Raminder Jangao Portfolio', url: 'https://raminderjangao.vercel.app', category: 'Portfolio' },
    { title: 'Fire Incident System', url: 'https://fire-incident-system-7gkj.vercel.app/', category: 'Emergency' },
    { title: 'Crime System', url: 'https://crimesystem123.vercel.app/', category: 'Security' },
    { title: 'Tales Web', url: 'https://tales-web-wpjg.vercel.app/', category: 'Entertainment' },
    { title: 'Galaxy Nutrition System', url: 'https://galaxy-nutrition-system.vercel.app/', category: 'Health' },
    { title: 'Vue Dev Ram', url: 'https://vue-dev-ram.vercel.app/customer', category: 'Vue.js' },
    { title: 'React House Weld', url: 'https://react-house-weld.vercel.app/', category: 'React' },
    { title: '3D Project', url: 'https://3-dasdasdasd.vercel.app/', category: '3D' },
    { title: 'Dev Ram 2', url: 'https://devram2.vercel.app/', category: 'Portfolio' },
    { title: 'Resort Management', url: 'https://resort-management-react-iota.vercel.app/', category: 'Management' },
    { title: 'Quick Find', url: 'https://quick-find1234.vercel.app/login', category: 'Utility' },
    { title: 'Flappy Bird', url: 'https://flappy-bird-xz7z.vercel.app/', category: 'Game' },
    { title: 'Car Mock Up', url: 'https://car-mock-up.vercel.app/', category: 'Design' },
    { title: 'Button Vert', url: 'https://button-vert.vercel.app/', category: 'UI/UX' },
    { title: 'Dev Ram 9', url: 'https://dev-ram9.vercel.app/', category: 'Portfolio' },
    { title: 'E-Commerce', url: 'https://ecomerse123.vercel.app/about', category: 'E-Commerce' },
    { title: 'Coffee Shop', url: 'https://coffee-gray-seven.vercel.app/about', category: 'E-Commerce' },
    { title: 'Sweet Treats Shop', url: 'https://sweet-treats-shop-react.vercel.app/', category: 'E-Commerce' },
    { title: 'Horror Forum System', url: 'https://horror-furom-system-react.vercel.app/developer', category: 'Forum' },
    { title: 'Coffee Dev Ram', url: 'https://coffe-dev-raminders-projects-ca108c11.vercel.app/', category: 'E-Commerce' },
    { title: 'Inventory System', url: 'https://inventory-nine-lilac.vercel.app/about', category: 'Management' },
    { title: 'Mock Up Project', url: 'https://mock-up-project12345.vercel.app/developer', category: 'Design' },
    { title: 'Events Dev Ram', url: 'https://eventsdev-ram2-b4l8.vercel.app/about', category: 'Events' },
  ]

  const categories = Array.from(new Set(projects.map(p => p.category)))

  const filteredProjects = selectedCategory === 'All' 
    ? projects 
    : projects.filter(p => p.category === selectedCategory)

  return (
    <section id="projects" className="section-container">
      <motion.div
        initial={{ opacity: 0, y: 50 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
        className="text-center mb-16"
      >
        <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold mb-3 sm:mb-4 px-4">
          <span className="gradient-text">Portfolio Projects</span>
        </h2>
        <p className="text-gray-400 text-base sm:text-lg max-w-2xl mx-auto px-4">
          Showcasing a diverse range of web applications and systems built with modern technologies
        </p>
      </motion.div>

      {/* Category Filter */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
        className="flex flex-wrap justify-center gap-2 sm:gap-3 mb-8 sm:mb-12 px-4"
      >
        <button
          onClick={() => setSelectedCategory('All')}
          className={`px-4 sm:px-6 py-2 rounded-full font-medium transition-all text-sm sm:text-base touch-manipulation min-h-[44px] ${
            selectedCategory === 'All'
              ? 'bg-gradient-to-r from-blue-500 to-purple-500 text-white'
              : 'bg-gray-800/50 text-gray-300 hover:bg-gray-700/50'
          }`}
        >
          All
        </button>
        {categories.map((category) => (
          <button
            key={category}
            onClick={() => setSelectedCategory(category)}
            className={`px-4 sm:px-6 py-2 rounded-full font-medium transition-all text-sm sm:text-base touch-manipulation min-h-[44px] ${
              selectedCategory === category
                ? 'bg-gradient-to-r from-blue-500 to-purple-500 text-white'
                : 'bg-gray-800/50 text-gray-300 hover:bg-gray-700/50'
            }`}
          >
            {category}
          </button>
        ))}
      </motion.div>

      {/* Projects Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6 px-4 sm:px-0">
        {filteredProjects.map((project, index) => (
          <motion.a
            key={index}
            href={project.url}
            target="_blank"
            rel="noopener noreferrer"
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: index * 0.05 }}
            className="bg-gray-800/50 backdrop-blur-sm rounded-xl p-4 sm:p-6 border border-gray-700 card-hover group block touch-manipulation"
          >
            <div className="flex items-start justify-between mb-3 sm:mb-4 gap-2">
              <h3 className="text-lg sm:text-xl font-bold text-white group-hover:text-blue-400 transition-colors flex-1">
                {project.title}
              </h3>
              <FaExternalLinkAlt className="text-gray-400 group-hover:text-blue-400 transition-colors flex-shrink-0 mt-1" size={16} />
            </div>
            <span className="inline-block px-2 sm:px-3 py-1 bg-blue-500/10 text-blue-400 text-xs sm:text-sm rounded-full border border-blue-500/20 mb-3 sm:mb-0">
              {project.category}
            </span>
            <div className="mt-3 sm:mt-4 pt-3 sm:pt-4 border-t border-gray-700">
              <p className="text-gray-400 text-xs sm:text-sm truncate break-all">{project.url}</p>
            </div>
          </motion.a>
        ))}
      </div>
    </section>
  )
}

export default Projects
