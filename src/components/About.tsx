import { motion } from 'framer-motion'
import { FaCode, FaServer, FaDatabase, FaCloud } from 'react-icons/fa'

const About = () => {
  const services = [
    {
      icon: FaCode,
      title: 'Fullstack Development',
      description: 'End-to-end web and mobile application development. From one-time builds to long-term capstone systems — frontend, backend, database, APIs — unlimited refactoring until perfect.',
    },
    {
      icon: FaServer,
      title: 'Backend & APIs',
      description: 'Robust server-side development with Python (Flask, Django), PHP (Laravel), Node.js, and RESTful API design. Full transparency, flexible deals.',
    },
    {
      icon: FaDatabase,
      title: 'Database Solutions',
      description: 'MySQL, MongoDB, SQLite, Firebase integration. Designing and optimizing database schemas for scalable applications.',
    },
    {
      icon: FaCloud,
      title: 'DevOps & Deployment',
      description: 'Docker, Kubernetes, cloud deployment, CI/CD pipelines. Deploying applications on Windows, macOS, and cloud platforms.',
    },
  ]

  return (
    <section id="about" className="section-container">
      <motion.div
        initial={{ opacity: 0, y: 50 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
        className="text-center mb-16"
      >
        <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold mb-3 sm:mb-4 px-4">
          <span className="gradient-text">About Me</span>
        </h2>
        <p className="text-gray-400 text-base sm:text-lg max-w-2xl mx-auto px-4">
          Passionate fullstack developer with expertise in modern web technologies
        </p>
      </motion.div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 sm:gap-8 mb-8 sm:mb-12 px-4 sm:px-0">
        <motion.div
          initial={{ opacity: 0, x: -50 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="bg-gray-800/50 backdrop-blur-sm rounded-2xl p-4 sm:p-6 md:p-8 border border-gray-700"
        >
          <h3 className="text-xl sm:text-2xl font-bold mb-3 sm:mb-4 text-white">Who I Am</h3>
          <p className="text-gray-400 leading-relaxed mb-3 sm:mb-4 text-sm sm:text-base">
            I'm Raminder Jangao, a dedicated fullstack developer always open for development and accepting commissions. 
            Specializing in modern web and mobile applications across multiple platforms and technologies.
          </p>
          <p className="text-gray-400 leading-relaxed">
            From one-time builds to long-term capstone systems — frontend, backend, database, APIs — 
            I provide unlimited refactoring until it's perfect. Full transparency, flexible deals, with proof of legitimacy.
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, x: 50 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="bg-gray-800/50 backdrop-blur-sm rounded-2xl p-4 sm:p-6 md:p-8 border border-gray-700"
        >
          <h3 className="text-2xl font-bold mb-4 text-white">Services Offered</h3>
          <p className="text-gray-400 leading-relaxed mb-4">
            💻 Programming Languages & Frameworks: Python (Flask, Django), PHP (Native, Laravel), 
            Vue.js, React, Angular, TypeScript, JavaScript, React Native, Flutter, Java, Kotlin, Swift, 
            C#, JavaFX, Ruby, Perl, Lua.
          </p>
          <p className="text-gray-400 leading-relaxed">
            🎯 Vanilla HTML & CSS – No dependencies, just clean, fast, and responsive. 
            Drop your price or project idea! 📩 Full transparency, flexible deals. 📁 Proof of legitimacy.
          </p>
        </motion.div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6 px-4 sm:px-0">
        {services.map((service, index) => (
          <motion.div
            key={index}
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: index * 0.1 }}
            className="bg-gray-800/50 backdrop-blur-sm rounded-xl p-6 border border-gray-700 card-hover"
          >
            <div className="text-blue-400 mb-4">
              <service.icon size={32} />
            </div>
            <h4 className="text-lg sm:text-xl font-bold mb-2 text-white">{service.title}</h4>
            <p className="text-gray-400 text-xs sm:text-sm leading-relaxed">{service.description}</p>
          </motion.div>
        ))}
      </div>
    </section>
  )
}

export default About

