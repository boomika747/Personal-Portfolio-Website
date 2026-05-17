import { motion } from 'framer-motion';
import { Parallax } from 'react-scroll-parallax';
import { ChevronDown } from 'lucide-react';

const Hero = () => {
  return (
    <section id="home" className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Background Parallax Elements */}
      <Parallax speed={-20} className="absolute inset-0 pointer-events-none opacity-20">
        <div className="absolute top-[20%] left-[10%] w-64 h-64 bg-primary-500 rounded-full mix-blend-screen filter blur-[100px] animate-pulse"></div>
        <div className="absolute top-[40%] right-[10%] w-96 h-96 bg-secondary-500 rounded-full mix-blend-screen filter blur-[120px] animate-pulse" style={{ animationDelay: '2s' }}></div>
      </Parallax>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center mt-20">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
        >
          <span className="inline-block py-1 px-3 rounded-full glass text-sm font-medium text-primary-400 mb-6">
            Available for new opportunities
          </span>
          <h1 className="font-display text-5xl md:text-7xl lg:text-8xl font-bold tracking-tight mb-6">
            Hi, I'm <span className="text-gradient">Jane Doe</span>
          </h1>
          <h2 className="text-2xl md:text-3xl text-gray-400 font-light mb-8 max-w-2xl mx-auto">
            A Full Stack Developer crafting beautiful, digital experiences.
          </h2>
          
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <a 
              href="#projects" 
              className="px-8 py-4 rounded-full bg-primary-600 hover:bg-primary-500 text-white font-medium transition-all duration-300 transform hover:-translate-y-1 hover:shadow-lg hover:shadow-primary-500/25"
            >
              View My Work
            </a>
            <a 
              href="#contact" 
              className="px-8 py-4 rounded-full glass hover:bg-white/10 text-white font-medium transition-all duration-300"
            >
              Contact Me
            </a>
          </div>
        </motion.div>
      </div>

      <motion.div 
        className="absolute bottom-10 left-1/2 transform -translate-x-1/2"
        animate={{ y: [0, 10, 0] }}
        transition={{ duration: 2, repeat: Infinity }}
      >
        <a href="#about" className="text-gray-400 hover:text-white transition-colors">
          <ChevronDown size={32} />
        </a>
      </motion.div>
    </section>
  );
};

export default Hero;
