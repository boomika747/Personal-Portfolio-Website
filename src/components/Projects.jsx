import { motion } from 'framer-motion';
import { Code, ExternalLink } from 'lucide-react';

const projects = [
  {
    title: 'E-Commerce Dashboard',
    description: 'A full-stack dashboard for e-commerce platforms with real-time analytics, inventory management, and beautiful data visualizations.',
    tech: ['React', 'Next.js', 'Tailwind', 'PostgreSQL'],
    github: 'https://github.com/janedoe/ecommerce-dashboard',
    live: 'https://demo-ecommerce-dashboard.vercel.app',
    image: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&q=80&w=800'
  },
  {
    title: 'AI Content Generator',
    description: 'An application that leverages OpenAI to generate marketing copy, blog posts, and social media content based on simple prompts.',
    tech: ['React', 'Node.js', 'Express', 'OpenAI API'],
    github: 'https://github.com/janedoe/ai-generator',
    live: 'https://ai-content-gen-demo.vercel.app',
    image: 'https://images.unsplash.com/photo-1677442136019-21780ecad995?auto=format&fit=crop&q=80&w=800'
  },
  {
    title: 'TaskFlow Manager',
    description: 'A beautifully designed task management tool with drag-and-drop functionality, dark mode, and collaborative features.',
    tech: ['Vue.js', 'Firebase', 'Tailwind CSS', 'Framer Motion'],
    github: 'https://github.com/janedoe/taskflow',
    live: 'https://taskflow-demo.vercel.app',
    image: 'https://images.unsplash.com/photo-1611224923853-80b023f02d71?auto=format&fit=crop&q=80&w=800'
  }
];

const Projects = () => {
  return (
    <section id="projects" className="py-24 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div 
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl md:text-5xl font-display font-bold mb-4">Featured <span className="text-gradient">Projects</span></h2>
          <div className="w-24 h-1 bg-primary-500 mx-auto rounded-full"></div>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {projects.map((project, index) => (
            <motion.div 
              key={project.title}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.5, delay: index * 0.2 }}
              className="glass rounded-2xl overflow-hidden group hover:-translate-y-2 transition-transform duration-300"
            >
              <div className="h-48 overflow-hidden relative">
                <div className="absolute inset-0 bg-dark-900/40 group-hover:bg-transparent transition-colors duration-300 z-10"></div>
                <img 
                  src={project.image} 
                  alt={project.title} 
                  className="w-full h-full object-cover transform group-hover:scale-110 transition-transform duration-700"
                  loading="lazy"
                />
              </div>
              <div className="p-6">
                <h3 className="text-xl font-bold font-display mb-2 text-white group-hover:text-primary-400 transition-colors">{project.title}</h3>
                <p className="text-gray-400 text-sm mb-4 h-20 line-clamp-3">
                  {project.description}
                </p>
                <div className="flex flex-wrap gap-2 mb-6">
                  {project.tech.map(tech => (
                    <span key={tech} className="text-xs font-medium px-2 py-1 bg-dark-800 rounded border border-white/10 text-gray-300">
                      {tech}
                    </span>
                  ))}
                </div>
                <div className="flex gap-4">
                  <a 
                    href={project.github} 
                    target="_blank" 
                    rel="noopener noreferrer"
                    className="flex items-center gap-1 text-sm font-medium text-gray-300 hover:text-white transition-colors"
                  >
                    <Code size={16} /> Code
                  </a>
                  <a 
                    href={project.live} 
                    target="_blank" 
                    rel="noopener noreferrer"
                    className="flex items-center gap-1 text-sm font-medium text-primary-400 hover:text-primary-300 transition-colors"
                  >
                    <ExternalLink size={16} /> Live Demo
                  </a>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Projects;
