'use client'

import { motion } from 'framer-motion'
import { ExternalLink, Github, Eye } from 'lucide-react'

const ProjectsSection = () => {
  const projects = [
    {
      id: 1,
      title: "E-Commerce Platform",
      description: "A full-stack e-commerce platform built with Next.js and Nest.js. Features include user authentication, product catalog, shopping cart, payment integration, and admin dashboard.",
      technologies: ["Next.js", "Nest.js", "TypeScript", "MongoDB", "Stripe"],
      image: "/api/placeholder/600/400",
      githubUrl: "https://github.com",
      liveUrl: "https://demo.com",
      category: "Full Stack"
    },
    {
      id: 2,
      title: "Task Management App",
      description: "A collaborative task management application with real-time updates. Built with React.js frontend and Node.js backend, featuring drag-and-drop functionality and team collaboration.",
      technologies: ["React.js", "Node.js", "Socket.io", "PostgreSQL", "Tailwind"],
      image: "/api/placeholder/600/400",
      githubUrl: "https://github.com",
      liveUrl: "https://demo.com",
      category: "Frontend"
    },
    {
      id: 3,
      title: "Weather Dashboard",
      description: "A responsive weather dashboard displaying current conditions and forecasts. Features location-based weather data, interactive charts, and beautiful UI design.",
      technologies: ["React.js", "Chart.js", "Weather API", "CSS3", "LocalStorage"],
      image: "/api/placeholder/600/400",
      githubUrl: "https://github.com",
      liveUrl: "https://demo.com",
      category: "Frontend"
    },
    {
      id: 4,
      title: "Blog API Service",
      description: "RESTful API service for a blogging platform built with Nest.js. Includes authentication, CRUD operations, file uploads, and comprehensive documentation.",
      technologies: ["Nest.js", "TypeScript", "JWT", "Swagger", "MySQL"],
      image: "/api/placeholder/600/400",
      githubUrl: "https://github.com",
      liveUrl: "https://demo.com",
      category: "Backend"
    },
    {
      id: 5,
      title: "Portfolio Website",
      description: "Modern portfolio website showcasing responsive design and smooth animations. Built with Next.js and Tailwind CSS for optimal performance and SEO.",
      technologies: ["Next.js", "Tailwind CSS", "Framer Motion", "TypeScript"],
      image: "/api/placeholder/600/400",
      githubUrl: "https://github.com",
      liveUrl: "https://demo.com",
      category: "Frontend"
    },
    {
      id: 6,
      title: "Real-time Chat App",
      description: "Real-time messaging application with multiple chat rooms, file sharing, and emoji support. Built with modern web technologies for seamless communication.",
      technologies: ["React.js", "Socket.io", "Node.js", "MongoDB", "Cloudinary"],
      image: "/api/placeholder/600/400",
      githubUrl: "https://github.com",
      liveUrl: "https://demo.com",
      category: "Full Stack"
    }
  ]

  const categories = ["All", "Full Stack", "Frontend", "Backend"]

  return (
    <section id="projects" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl font-bold text-gray-900 mb-4">Featured Projects</h2>
          <div className="w-24 h-1 bg-blue-600 mx-auto mb-8"></div>
          <p className="text-lg text-gray-600 max-w-3xl mx-auto">
            Here are some of my recent projects that showcase my skills in modern web development.
            Each project demonstrates different aspects of full-stack development.
          </p>
        </motion.div>

        {/* Category Filter */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="flex justify-center mb-12"
        >
          <div className="flex flex-wrap gap-2">
            {categories.map((category) => (
              <button
                key={category}
                className="px-4 py-2 rounded-full border border-gray-300 text-gray-600 hover:border-blue-500 hover:text-blue-600 transition-colors duration-200 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2"
              >
                {category}
              </button>
            ))}
          </div>
        </motion.div>

        {/* Projects Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {projects.map((project, index) => (
            <motion.div
              key={project.id}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: index * 0.1 }}
              viewport={{ once: true }}
              className="bg-white rounded-lg shadow-md overflow-hidden hover:shadow-xl transition-shadow duration-300 group"
            >
              {/* Project Image */}
              <div className="relative h-48 bg-gradient-to-br from-blue-100 to-purple-100 overflow-hidden">
                <div className="absolute inset-0 flex items-center justify-center">
                  <div className="text-6xl opacity-20">🚀</div>
                </div>
                {/* Hover overlay */}
                <div className="absolute inset-0 bg-black bg-opacity-0 group-hover:bg-opacity-70 transition-all duration-300 flex items-center justify-center">
                  <div className="opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex space-x-4">
                    <a
                      href={project.liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="p-2 bg-white rounded-full hover:bg-gray-100 transition-colors"
                    >
                      <Eye size={20} className="text-gray-700" />
                    </a>
                    <a
                      href={project.githubUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="p-2 bg-white rounded-full hover:bg-gray-100 transition-colors"
                    >
                      <Github size={20} className="text-gray-700" />
                    </a>
                  </div>
                </div>
              </div>

              {/* Project Content */}
              <div className="p-6">
                <div className="flex items-center justify-between mb-2">
                  <span className="text-xs font-medium text-blue-600 bg-blue-100 px-2 py-1 rounded">
                    {project.category}
                  </span>
                </div>
                
                <h3 className="text-xl font-semibold text-gray-900 mb-2">
                  {project.title}
                </h3>
                
                <p className="text-gray-600 text-sm mb-4 line-clamp-3">
                  {project.description}
                </p>

                {/* Technologies */}
                <div className="flex flex-wrap gap-2 mb-4">
                  {project.technologies.slice(0, 3).map((tech) => (
                    <span
                      key={tech}
                      className="text-xs bg-gray-100 text-gray-700 px-2 py-1 rounded"
                    >
                      {tech}
                    </span>
                  ))}
                  {project.technologies.length > 3 && (
                    <span className="text-xs text-gray-500">
                      +{project.technologies.length - 3} more
                    </span>
                  )}
                </div>

                {/* Action Buttons */}
                <div className="flex space-x-3">
                  <a
                    href={project.liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex-1 text-center px-4 py-2 bg-blue-600 text-white text-sm rounded hover:bg-blue-700 transition-colors duration-200"
                  >
                    Live Demo
                  </a>
                  <a
                    href={project.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex-1 text-center px-4 py-2 border border-gray-300 text-gray-700 text-sm rounded hover:bg-gray-50 transition-colors duration-200"
                  >
                    Source Code
                  </a>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Call to Action */}
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-center mt-16"
        >
          <p className="text-lg text-gray-600 mb-6">
            Interested in working together on your next project?
          </p>
          <a
            href="#contact"
            className="inline-flex items-center px-6 py-3 border border-transparent text-base font-medium rounded-md text-white bg-blue-600 hover:bg-blue-700 transition-colors duration-200"
          >
            Let&apos;s Collaborate
            <ExternalLink size={20} className="ml-2" />
          </a>
        </motion.div>
      </div>
    </section>
  )
}

export default ProjectsSection