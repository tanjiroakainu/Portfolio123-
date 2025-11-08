import { motion } from 'framer-motion'
import {
  SiTypescript,
  SiReact,
  SiNodedotjs,
  SiExpress,
  SiMongodb,
  SiPostgresql,
  SiTailwindcss,
  SiGit,
  SiDocker,
  SiJavascript,
  SiPython,
  SiVuedotjs,
  SiAngular,
  SiPhp,
  SiLaravel,
  SiFlutter,
  SiKotlin,
  SiSwift,
  SiCsharp,
  SiFirebase,
  SiMysql,
  SiNextdotjs,
  SiSupabase,
  SiBootstrap,
  SiBulma,
} from 'react-icons/si'

const Skills = () => {
  const skillCategories = [
    {
      title: 'Frontend Frameworks',
      skills: [
        { name: 'React', icon: SiReact, level: 95 },
        { name: 'Vue.js', icon: SiVuedotjs, level: 90 },
        { name: 'Angular', icon: SiAngular, level: 85 },
        { name: 'Next.js', icon: SiNextdotjs, level: 90 },
        { name: 'React Native', icon: SiReact, level: 90 },
        { name: 'TypeScript', icon: SiTypescript, level: 90 },
        { name: 'JavaScript', icon: SiJavascript, level: 95 },
      ],
    },
    {
      title: 'Backend & APIs',
      skills: [
        { name: 'Node.js', icon: SiNodedotjs, level: 90 },
        { name: 'Python', icon: SiPython, level: 90 },
        { name: 'PHP', icon: SiPhp, level: 85 },
        { name: 'Laravel', icon: SiLaravel, level: 85 },
        { name: 'Express', icon: SiExpress, level: 90 },
        { name: 'Django', icon: SiPython, level: 85 },
        { name: 'Flask', icon: SiPython, level: 85 },
      ],
    },
    {
      title: 'Mobile Development',
      skills: [
        { name: 'React Native', icon: SiReact, level: 90 },
        { name: 'Flutter', icon: SiFlutter, level: 85 },
        { name: 'Java', icon: SiKotlin, level: 80 },
        { name: 'Kotlin', icon: SiKotlin, level: 80 },
        { name: 'Swift', icon: SiSwift, level: 75 },
      ],
    },
    {
      title: 'Database & Cloud',
      skills: [
        { name: 'MongoDB', icon: SiMongodb, level: 90 },
        { name: 'MySQL', icon: SiMysql, level: 90 },
        { name: 'PostgreSQL', icon: SiPostgresql, level: 85 },
        { name: 'Firebase', icon: SiFirebase, level: 90 },
        { name: 'Supabase', icon: SiSupabase, level: 85 },
        { name: 'SQLite', icon: SiMysql, level: 85 },
      ],
    },
    {
      title: 'CSS Frameworks',
      skills: [
        { name: 'Tailwind CSS', icon: SiTailwindcss, level: 95 },
        { name: 'Bootstrap', icon: SiBootstrap, level: 90 },
        { name: 'Bulma CSS', icon: SiBulma, level: 85 },
        { name: 'Vanilla CSS', icon: SiTailwindcss, level: 95 },
      ],
    },
    {
      title: 'DevOps & Tools',
      skills: [
        { name: 'Docker', icon: SiDocker, level: 85 },
        { name: 'Kubernetes', icon: SiDocker, level: 75 },
        { name: 'Git', icon: SiGit, level: 95 },
        { name: 'C#', icon: SiCsharp, level: 80 },
      ],
    },
  ]

  const allTechIcons = [
    SiReact, SiVuedotjs, SiAngular, SiNodedotjs, SiPython, SiPhp, SiLaravel,
    SiTypescript, SiJavascript, SiMongodb, SiMysql, SiPostgresql, SiFirebase,
    SiTailwindcss, SiBootstrap, SiDocker, SiGit, SiFlutter, SiNextdotjs,
    SiSupabase, SiKotlin, SiSwift, SiCsharp,
  ]

  return (
    <section id="skills" className="section-container bg-gray-900/50">
      <motion.div
        initial={{ opacity: 0, y: 50 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
        className="text-center mb-16"
      >
        <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold mb-3 sm:mb-4 px-4">
          <span className="gradient-text">Skills & Technologies</span>
        </h2>
        <p className="text-gray-400 text-base sm:text-lg max-w-2xl mx-auto px-4">
          Comprehensive expertise across web, mobile, and backend technologies. Windows and macOS development.
        </p>
      </motion.div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6 mb-8 sm:mb-12 px-4 sm:px-0">
        {skillCategories.map((category, categoryIndex) => (
          <motion.div
            key={category.title}
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: categoryIndex * 0.1 }}
            className="bg-gray-800/50 backdrop-blur-sm rounded-2xl p-6 border border-gray-700"
          >
            <h3 className="text-lg sm:text-xl font-bold mb-3 sm:mb-4 text-white">{category.title}</h3>
            <div className="space-y-4">
              {category.skills.map((skill, skillIndex) => (
                <div key={skill.name}>
                  <div className="flex items-center justify-between mb-2">
                    <div className="flex items-center gap-2">
                      <skill.icon className="text-blue-400" size={20} />
                      <span className="text-gray-300 text-sm font-medium">{skill.name}</span>
                    </div>
                    <span className="text-gray-400 text-xs">{skill.level}%</span>
                  </div>
                  <div className="h-1.5 bg-gray-700 rounded-full overflow-hidden">
                    <motion.div
                      initial={{ width: 0 }}
                      whileInView={{ width: `${skill.level}%` }}
                      viewport={{ once: true }}
                      transition={{ duration: 1, delay: skillIndex * 0.05 }}
                      className="h-full bg-gradient-to-r from-blue-500 to-purple-500 rounded-full"
                    />
                  </div>
                </div>
              ))}
            </div>
          </motion.div>
        ))}
      </div>

      {/* Additional Technologies */}
      <motion.div
        initial={{ opacity: 0, y: 50 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6, delay: 0.4 }}
        className="bg-gray-800/50 backdrop-blur-sm rounded-2xl p-8 border border-gray-700"
      >
        <h3 className="text-2xl font-bold text-center mb-6 text-white">Additional Technologies</h3>
        <div className="flex flex-wrap gap-4 justify-center">
          <span className="px-4 py-2 bg-gray-700/50 rounded-lg text-gray-300 text-sm">JavaFX</span>
          <span className="px-4 py-2 bg-gray-700/50 rounded-lg text-gray-300 text-sm">Ruby</span>
          <span className="px-4 py-2 bg-gray-700/50 rounded-lg text-gray-300 text-sm">Perl</span>
          <span className="px-4 py-2 bg-gray-700/50 rounded-lg text-gray-300 text-sm">Lua</span>
          <span className="px-4 py-2 bg-gray-700/50 rounded-lg text-gray-300 text-sm">Expo</span>
          <span className="px-4 py-2 bg-gray-700/50 rounded-lg text-gray-300 text-sm">Cloud Functions</span>
          <span className="px-4 py-2 bg-gray-700/50 rounded-lg text-gray-300 text-sm">APK Development</span>
          <span className="px-4 py-2 bg-gray-700/50 rounded-lg text-gray-300 text-sm">Windows</span>
          <span className="px-4 py-2 bg-gray-700/50 rounded-lg text-gray-300 text-sm">macOS</span>
        </div>
      </motion.div>

      {/* Technology Stack Icons */}
      <motion.div
        initial={{ opacity: 0, y: 50 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6, delay: 0.5 }}
        className="mt-12"
      >
        <h3 className="text-2xl font-bold text-center mb-8 text-white">Technology Stack</h3>
        <div className="grid grid-cols-3 sm:grid-cols-4 md:grid-cols-6 lg:grid-cols-8 gap-3 sm:gap-4 px-4 sm:px-0">
          {allTechIcons.map((Icon, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, scale: 0 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.3, delay: index * 0.03 }}
              className="bg-gray-800/50 backdrop-blur-sm rounded-xl p-4 border border-gray-700 flex items-center justify-center card-hover"
            >
              <Icon className="text-gray-300 hover:text-blue-400 transition-colors" size={32} />
            </motion.div>
          ))}
        </div>
      </motion.div>
    </section>
  )
}

export default Skills
