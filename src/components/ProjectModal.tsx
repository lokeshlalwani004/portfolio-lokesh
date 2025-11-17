import { motion, AnimatePresence } from 'motion/react';
import { X, ExternalLink, Github } from 'lucide-react';
import { ImageWithFallback } from './figma/ImageWithFallback';

interface ProjectModalProps {
  isOpen: boolean;
  onClose: () => void;
  project: {
    title: string;
    description: string;
    image: string;
    tags: string[];
    longDescription: string;
    features: string[];
    demoUrl?: string;
    codeUrl?: string;
  } | null;
}

export function ProjectModal({ isOpen, onClose, project }: ProjectModalProps) {
  if (!project) return null;

  const handleDemo = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (project.demoUrl) {
      window.open(project.demoUrl, '_blank', 'noopener,noreferrer');
    }
  };

  const handleCode = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (project.codeUrl) {
      window.open(project.codeUrl, '_blank', 'noopener,noreferrer');
    }
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black/80 backdrop-blur-md z-50"
            onClick={onClose}
          />

          {/* Modal */}
          <motion.div
            initial={{ opacity: 0, scale: 0.8, rotateX: -15 }}
            animate={{ opacity: 1, scale: 1, rotateX: 0 }}
            exit={{ opacity: 0, scale: 0.8, rotateX: 15 }}
            transition={{ type: 'spring', duration: 0.8 }}
            className="fixed inset-4 md:inset-10 z-50 overflow-auto"
            style={{
              transformStyle: 'preserve-3d',
              perspective: '1500px',
            }}
          >
            <div
              className="relative max-w-5xl mx-auto rounded-3xl overflow-hidden"
              style={{
                background: 'rgba(0,0,0,0.9)',
                border: '2px solid rgba(0,255,255,0.3)',
                boxShadow: '0 0 100px rgba(0,255,255,0.3), inset 0 0 50px rgba(0,255,255,0.05)',
              }}
            >
              {/* Close button */}
              <motion.button
                whileHover={{ scale: 1.1, rotate: 90 }}
                whileTap={{ scale: 0.9 }}
                onClick={onClose}
                className="absolute top-6 right-6 z-10 p-3 rounded-full"
                style={{
                  background: 'rgba(0,0,0,0.8)',
                  border: '1px solid rgba(255,0,255,0.5)',
                  boxShadow: '0 0 20px rgba(255,0,255,0.3)',
                }}
              >
                <X className="w-6 h-6 text-pink-400" />
              </motion.button>

              {/* Hero image with floating effect */}
              <motion.div
                initial={{ y: 50, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ delay: 0.3, duration: 0.8 }}
                className="relative h-96 overflow-hidden"
              >
                <motion.div
                  animate={{
                    y: [0, -10, 0],
                  }}
                  transition={{
                    duration: 4,
                    repeat: Infinity,
                    ease: 'easeInOut',
                  }}
                >
                  <ImageWithFallback
                    src={project.image}
                    alt={project.title}
                    className="w-full h-96 object-cover"
                  />
                </motion.div>
                
                {/* Hologram grid overlay */}
                <div
                  className="absolute inset-0 pointer-events-none"
                  style={{
                    backgroundImage: 'linear-gradient(rgba(0,255,255,0.1) 1px, transparent 1px), linear-gradient(90deg, rgba(0,255,255,0.1) 1px, transparent 1px)',
                    backgroundSize: '50px 50px',
                    opacity: 0.3,
                  }}
                />

                {/* Gradient overlay */}
                <div
                  className="absolute inset-0"
                  style={{
                    background: 'linear-gradient(180deg, transparent 0%, rgba(0,0,0,0.95) 100%)',
                  }}
                />

                {/* Title overlay */}
                <motion.div
                  initial={{ opacity: 0, y: 30 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.5 }}
                  className="absolute bottom-8 left-8 right-8"
                >
                  <h2
                    className="text-5xl md:text-6xl mb-4"
                    style={{
                      background: 'linear-gradient(90deg, #00ffff, #ff00ff, #00ff00)',
                      WebkitBackgroundClip: 'text',
                      WebkitTextFillColor: 'transparent',
                      backgroundClip: 'text',
                      textShadow: '0 0 30px rgba(0,255,255,0.5)',
                    }}
                  >
                    {project.title}
                  </h2>
                </motion.div>
              </motion.div>

              {/* Content */}
              <div className="p-8 md:p-12">
                {/* Tags */}
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.6 }}
                  className="flex flex-wrap gap-3 mb-8"
                >
                  {project.tags.map((tag, i) => (
                    <motion.span
                      key={i}
                      initial={{ opacity: 0, scale: 0 }}
                      animate={{ opacity: 1, scale: 1 }}
                      transition={{ delay: 0.7 + i * 0.05 }}
                      whileHover={{ scale: 1.1, y: -2 }}
                      className="px-4 py-2 rounded-full"
                      style={{
                        background: 'rgba(0,255,255,0.1)',
                        border: '1px solid rgba(0,255,255,0.5)',
                        color: '#00ffff',
                        boxShadow: '0 0 15px rgba(0,255,255,0.3)',
                      }}
                    >
                      {tag}
                    </motion.span>
                  ))}
                </motion.div>

                {/* Description */}
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.8 }}
                  className="mb-8"
                >
                  <p className="text-xl text-gray-300 leading-relaxed">
                    {project.longDescription}
                  </p>
                </motion.div>

                {/* Features */}
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.9 }}
                  className="mb-8"
                >
                  <h3
                    className="text-2xl mb-4"
                    style={{
                      background: 'linear-gradient(90deg, #ff00ff, #00ffff)',
                      WebkitBackgroundClip: 'text',
                      WebkitTextFillColor: 'transparent',
                      backgroundClip: 'text',
                    }}
                  >
                    Key Features
                  </h3>
                  <div className="grid md:grid-cols-2 gap-4">
                    {project.features.map((feature, i) => (
                      <motion.div
                        key={i}
                        initial={{ opacity: 0, x: -20 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: 1 + i * 0.1 }}
                        className="flex items-start gap-3 p-4 rounded-xl"
                        style={{
                          background: 'rgba(0,255,255,0.05)',
                          border: '1px solid rgba(0,255,255,0.2)',
                        }}
                      >
                        <div
                          className="w-2 h-2 rounded-full mt-2"
                          style={{
                            background: '#00ffff',
                            boxShadow: '0 0 10px #00ffff',
                          }}
                        />
                        <span className="text-gray-300">{feature}</span>
                      </motion.div>
                    ))}
                  </div>
                </motion.div>

                {/* Action buttons */}
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 1.2 }}
                  className="flex flex-wrap gap-4"
                >
                  {project.demoUrl && (
                    <motion.button
                      onClick={handleDemo}
                      whileHover={{ scale: 1.05, boxShadow: '0 0 30px rgba(0,255,255,0.5)' }}
                      whileTap={{ scale: 0.95 }}
                      className="flex items-center gap-2 px-6 py-3 rounded-full"
                      style={{
                        background: 'linear-gradient(90deg, #00ffff, #00ff00)',
                        color: '#000',
                      }}
                    >
                      <ExternalLink className="w-5 h-5" />
                      View Demo
                    </motion.button>
                  )}
                  {project.codeUrl && (
                    <motion.button
                      onClick={handleCode}
                      whileHover={{ scale: 1.05, boxShadow: '0 0 30px rgba(255,0,255,0.5)' }}
                      whileTap={{ scale: 0.95 }}
                      className="flex items-center gap-2 px-6 py-3 rounded-full"
                      style={{
                        background: 'transparent',
                        border: '2px solid rgba(255,0,255,0.5)',
                        color: '#ff00ff',
                      }}
                    >
                      <Github className="w-5 h-5" />
                      View Code
                    </motion.button>
                  )}
                </motion.div>
              </div>

              {/* Animated corner decorations */}
              <motion.div
                animate={{
                  scale: [1, 1.2, 1],
                  opacity: [0.3, 0.6, 0.3],
                }}
                transition={{ duration: 2, repeat: Infinity }}
                className="absolute top-0 left-0 w-32 h-32 pointer-events-none"
                style={{
                  background: 'radial-gradient(circle at top left, rgba(0,255,255,0.3) 0%, transparent 70%)',
                }}
              />
              <motion.div
                animate={{
                  scale: [1, 1.2, 1],
                  opacity: [0.3, 0.6, 0.3],
                }}
                transition={{ duration: 2, repeat: Infinity, delay: 1 }}
                className="absolute bottom-0 right-0 w-32 h-32 pointer-events-none"
                style={{
                  background: 'radial-gradient(circle at bottom right, rgba(255,0,255,0.3) 0%, transparent 70%)',
                }}
              />
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}
