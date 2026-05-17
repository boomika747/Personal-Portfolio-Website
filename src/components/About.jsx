import { motion } from 'framer-motion';

const About = () => {
  return (
    <section id="about" className="py-24 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div 
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl md:text-5xl font-display font-bold mb-4">About <span className="text-gradient">Me</span></h2>
          <div className="w-24 h-1 bg-primary-500 mx-auto rounded-full"></div>
        </motion.div>

        <div className="flex flex-col md:flex-row items-center gap-12">
          <motion.div 
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="w-full md:w-1/2 flex justify-center"
          >
            <div className="relative w-64 h-64 md:w-80 md:h-80 rounded-2xl overflow-hidden glass p-2 group">
              <div className="w-full h-full rounded-xl overflow-hidden relative">
                {/* Fallback image if no photo is available */}
                <div className="absolute inset-0 bg-gradient-to-br from-primary-600 to-secondary-600 mix-blend-multiply opacity-20 group-hover:opacity-0 transition-opacity duration-500 z-10"></div>
                <img 
                  src="https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&q=80&w=800" 
                  alt="Jane Doe" 
                  className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-500 transform group-hover:scale-105"
                  loading="lazy"
                />
              </div>
            </div>
          </motion.div>

          <motion.div 
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.6, delay: 0.4 }}
            className="w-full md:w-1/2"
          >
            <p className="text-lg text-gray-300 leading-relaxed mb-6">
              Hello! I'm Jane, a passionate developer who loves bridging the gap between design and engineering. My journey began when I tried to customize my first blog, and since then, I've been obsessed with creating fluid, accessible, and beautiful web experiences.
            </p>
            <p className="text-lg text-gray-300 leading-relaxed mb-6">
              I specialize in React and Node.js, building full-stack applications that are scalable and maintainable. Recently, I've been diving deep into WebGL and advanced CSS animations to push the boundaries of what's possible on the web.
            </p>
            <p className="text-lg text-gray-300 leading-relaxed">
              When I'm not coding, you can find me exploring local coffee shops, reading sci-fi novels, or contributing to open-source projects.
            </p>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default About;
