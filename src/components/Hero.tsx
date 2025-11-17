import { motion, useScroll, useTransform } from 'motion/react';
import { ChevronDown } from 'lucide-react';

export function Hero() {
  const { scrollYProgress } = useScroll();
  const y = useTransform(scrollYProgress, [0, 1], [0, 200]);
  const opacity = useTransform(scrollYProgress, [0, 0.5], [1, 0]);

  const scrollToProjects = () => {
    const projectsSection = document.getElementById('projects');
    if (projectsSection) {
      projectsSection.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Hologram effect overlay */}
      <div className="absolute inset-0 pointer-events-none">
        <div
          className="absolute inset-0"
          style={{
            background: 'repeating-linear-gradient(0deg, rgba(0,255,255,0.03) 0px, transparent 2px, transparent 4px)',
            animation: 'scan 8s linear infinite',
          }}
        />
      </div>

      <motion.div 
        className="relative z-10 text-center px-6"
        style={{ y, opacity }}
      >
        {/* Name with glitch effect */}
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.2 }}
          className="relative inline-block mb-6"
        >
          <h1
            className="text-7xl md:text-9xl mb-4 relative"
            style={{
              textShadow: '0 0 20px rgba(0,255,255,0.5), 0 0 40px rgba(0,255,255,0.3)',
            }}
          >
            <span
              className="inline-block"
              style={{
                background: 'linear-gradient(45deg, #00ffff, #ff00ff, #00ff00, #ffff00)',
                backgroundSize: '300% 300%',
                WebkitBackgroundClip: 'text',
                WebkitTextFillColor: 'transparent',
                backgroundClip: 'text',
                animation: 'gradient 4s ease infinite',
              }}
            >
              LOKESH LALWANI
            </span>
          </h1>
          
          {/* Glitch effect overlay */}
          <motion.div
            className="absolute inset-0 pointer-events-none"
            animate={{
              opacity: [0, 1, 0],
              x: [0, -2, 2, 0],
            }}
            transition={{
              duration: 0.3,
              repeat: Infinity,
              repeatDelay: 5,
            }}
          >
            <h1
              className="text-7xl md:text-9xl"
              style={{
                color: '#ff00ff',
                textShadow: '2px 0 #00ffff',
                mixBlendMode: 'screen',
              }}
            >
              LOKESH LALWANI
            </h1>
          </motion.div>
        </motion.div>

        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1, delay: 0.5 }}
          className="text-xl md:text-3xl mb-3 text-cyan-300"
          style={{
            textShadow: '0 0 10px rgba(0,255,255,0.5)',
          }}
        >
          Frontend Developer, Graphic Designer & UI/UX Designer
        </motion.p>

        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1, delay: 0.7 }}
          className="text-lg md:text-xl mb-8 text-gray-400"
        >
          Chandigarh University • Class of 2026
        </motion.p>

        {/* CTA Button */}
        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, delay: 0.9 }}
          className="inline-block relative"
        >
          <button
            onClick={scrollToProjects}
            className="px-8 py-4 rounded-full relative overflow-hidden cursor-pointer"
            style={{
              background: 'rgba(0,0,0,0.5)',
              border: '2px solid rgba(0,255,255,0.3)',
              boxShadow: '0 0 30px rgba(0,255,255,0.2), inset 0 0 20px rgba(0,255,255,0.1)',
              backdropFilter: 'blur(10px)',
            }}
          >
            <motion.div
              className="absolute inset-0"
              style={{
                background: 'linear-gradient(90deg, transparent, rgba(0,255,255,0.2), transparent)',
              }}
              animate={{
                x: ['-100%', '200%'],
              }}
              transition={{
                duration: 3,
                repeat: Infinity,
                ease: 'linear',
              }}
            />
            <span className="relative z-10 text-cyan-400">Explore My Work</span>
          </button>
        </motion.div>
      </motion.div>

      {/* Scroll indicator */}
      <motion.div
        className="absolute bottom-12 left-1/2 -translate-x-1/2 cursor-pointer"
        onClick={scrollToProjects}
        animate={{
          y: [0, 10, 0],
        }}
        transition={{
          duration: 2,
          repeat: Infinity,
          ease: 'easeInOut',
        }}
      >
        <ChevronDown className="w-8 h-8 text-cyan-400" style={{ filter: 'drop-shadow(0 0 8px rgba(0,255,255,0.6))' }} />
      </motion.div>

      <style>{`
        @keyframes gradient {
          0% { background-position: 0% 50%; }
          50% { background-position: 100% 50%; }
          100% { background-position: 0% 50%; }
        }
        @keyframes scan {
          0% { transform: translateY(-100%); }
          100% { transform: translateY(100%); }
        }
      `}</style>
    </section>
  );
}
