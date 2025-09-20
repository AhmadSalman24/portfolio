'use client'

import { motion } from 'framer-motion'
import { Code, Laptop, Lightbulb, Users } from 'lucide-react'

const AboutSection = () => {
  const highlights = [
    {
      icon: Code,
      title: "Clean Code",
      description: "Writing maintainable and scalable code following best practices"
    },
    {
      icon: Lightbulb,
      title: "Problem Solving",
      description: "Analytical thinking to solve complex technical challenges"
    },
    {
      icon: Laptop,
      title: "Modern Tech",
      description: "Staying updated with latest technologies and frameworks"
    },
    {
      icon: Users,
      title: "Collaboration",
      description: "Working effectively in teams and cross-functional environments"
    }
  ]

  return (
    <section id="about" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl font-bold text-gray-900 mb-4">About Me</h2>
          <div className="w-24 h-1 bg-blue-600 mx-auto mb-8"></div>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          {/* Text Content */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="space-y-6"
          >
            <h3 className="text-2xl font-semibold text-gray-900">
              Passionate Software Engineer
            </h3>
            <div className="space-y-4 text-gray-600 leading-relaxed">
              <p>
                I&apos;m a dedicated software engineer with a passion for creating innovative 
                web applications that solve real-world problems. My journey in software 
                development has equipped me with a strong foundation in modern web technologies.
              </p>
              <p>
                With expertise in <span className="font-semibold text-blue-600">HTML, CSS, React.js, Next.js, and Nest.js</span>, 
                I enjoy building full-stack applications that are both functional and beautiful. 
                I believe in writing clean, maintainable code and following industry best practices.
              </p>
              <p>
                When I&apos;m not coding, I&apos;m constantly learning new technologies and contributing 
                to open-source projects. I love collaborating with teams and sharing knowledge 
                with fellow developers.
              </p>
            </div>

            <div className="grid grid-cols-2 gap-4 mt-8">
              <div>
                <h4 className="font-semibold text-gray-900 mb-2">Experience</h4>
                <p className="text-gray-600">2+ Years</p>
              </div>
              <div>
                <h4 className="font-semibold text-gray-900 mb-2">Projects</h4>
                <p className="text-gray-600">15+ Completed</p>
              </div>
            </div>
          </motion.div>

          {/* Highlights Grid */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="grid grid-cols-1 sm:grid-cols-2 gap-6"
          >
            {highlights.map((highlight, index) => {
              const Icon = highlight.icon
              return (
                <motion.div
                  key={highlight.title}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, delay: index * 0.1 }}
                  viewport={{ once: true }}
                  className="bg-gray-50 p-6 rounded-lg hover:shadow-lg transition-shadow duration-300"
                >
                  <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center mb-4">
                    <Icon size={24} className="text-blue-600" />
                  </div>
                  <h4 className="text-lg font-semibold text-gray-900 mb-2">
                    {highlight.title}
                  </h4>
                  <p className="text-gray-600 text-sm">
                    {highlight.description}
                  </p>
                </motion.div>
              )
            })}
          </motion.div>
        </div>
      </div>
    </section>
  )
}

export default AboutSection