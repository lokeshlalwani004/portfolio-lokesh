import { motion, useMotionValue, useTransform } from 'motion/react';
import { ExternalLink } from 'lucide-react';
import { ImageWithFallback } from './figma/ImageWithFallback';
import { useState } from 'react';

interface ProjectCardProps {
  title: string;
  description: string;
  image: string;
  tags: string[];
  onClick: () => void;
}

export function ProjectCard({ title, description, image, tags, onClick }: ProjectCardProps) {
  const [isHovered, setIsHovered] = useState(false);
  const x = useMotionValue(0);
  const y = useMotionValue(0);

  const rotateX = useTransform(y, [-100, 100], [15, -15]);
  const rotateY = useTransform(x, [-100, 100], [-15, 15]);

  const handleMouseMove = (event: React.MouseEvent<HTMLDivElement>) => {
    const rect = event.currentTarget.getBoundingClientRect();
    const centerX = rect.left + rect.width / 2;
    const centerY = rect.top + rect.height / 2;
    x.set(event.clientX - centerX);
    y.set(event.clientY - centerY);
  };

  const handleMouseLeave = () => {
    setIsHovered(false);
    x.set(0);
    y.set(0);
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.3 }}
      className="relative group cursor-pointer"
      style={{
        transformStyle: 'preserve-3d',
        perspective: '1000px',
      }}
      onMouseMove={handleMouseMove}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={handleMouseLeave}
      onClick={onClick}
    >
      <motion.div
        style={{
          rotateX,
          rotateY,
          transformStyle: 'preserve-3d',
        }}
        transition={{ type: 'spring', stiffness: 300, damping: 30 }}
      >
      <div
        className="relative rounded-2xl overflow-hidden"
        style={{
          background: 'rgba(0,0,0,0.6)',
          border: '1px solid rgba(0,255,255,0.2)',
          boxShadow: '0 8px 32px rgba(0,0,0,0.3)',
          backdropFilter: 'blur(10px)',
        }}
      >
        {/* Glow effect on hover */}
        <motion.div
          className="absolute inset-0 rounded-2xl pointer-events-none z-20"
          animate={{ opacity: isHovered ? 1 : 0 }}
          style={{
            background: 'radial-gradient(circle at center, rgba(0,255,255,0.1) 0%, transparent 70%)',
            boxShadow: '0 0 60px rgba(0,255,255,0.3)',
          }}
        />

        {/* 3D Depth layers */}
        <motion.div
          className="absolute inset-0 rounded-2xl pointer-events-none"
          style={{
            transform: 'translateZ(-20px)',
            background: 'rgba(0,255,255,0.05)',
            filter: 'blur(10px)',
          }}
        />
        <motion.div
          className="absolute inset-0 rounded-2xl pointer-events-none"
          style={{
            transform: 'translateZ(-40px)',
            background: 'rgba(255,0,255,0.05)',
            filter: 'blur(15px)',
          }}
        />

        {/* Image container */}
        <div className="relative h-64 overflow-hidden">
          <motion.div
            whileHover={{ scale: 1.1 }}
            transition={{ duration: 0.6 }}
          >
            <ImageWithFallback
              src={image}
              alt={title}
              className="w-full h-64 object-cover"
            />
          </motion.div>
          
          {/* Gradient overlay */}
          <div
            className="absolute inset-0"
            style={{
              background: 'linear-gradient(180deg, transparent 0%, rgba(0,0,0,0.8) 100%)',
            }}
          />

          {/* Hologram scan line */}
          <motion.div
            className="absolute inset-0 pointer-events-none"
            style={{
              background: 'linear-gradient(0deg, transparent 0%, rgba(0,255,255,0.1) 50%, transparent 100%)',
              height: '100%',
            }}
            animate={{
              y: ['-100%', '200%'],
            }}
            transition={{
              duration: 3,
              repeat: Infinity,
              ease: 'linear',
            }}
          />
        </div>

        {/* Content */}
        <div className="p-6 relative z-10">
          <div className="flex items-start justify-between mb-3">
            <h3
              className="text-2xl"
              style={{
                background: 'linear-gradient(90deg, #00ffff, #ff00ff)',
                WebkitBackgroundClip: 'text',
                WebkitTextFillColor: 'transparent',
                backgroundClip: 'text',
              }}
            >
              {title}
            </h3>
            <motion.div
              whileHover={{ scale: 1.2, rotate: 45 }}
              transition={{ duration: 0.2 }}
            >
              <ExternalLink
                className="w-5 h-5 text-cyan-400"
                style={{ filter: 'drop-shadow(0 0 4px rgba(0,255,255,0.6))' }}
              />
            </motion.div>
          </div>

          <p className="text-gray-300 mb-4">{description}</p>

          {/* Tags */}
          <div className="flex flex-wrap gap-2">
            {tags.map((tag, i) => (
              <motion.span
                key={i}
                initial={{ opacity: 0, scale: 0.8 }}
                whileInView={{ opacity: 1, scale: 1 }}
                transition={{ delay: i * 0.1 }}
                className="px-3 py-1 text-xs rounded-full"
                style={{
                  background: 'rgba(0,255,255,0.1)',
                  border: '1px solid rgba(0,255,255,0.3)',
                  color: '#00ffff',
                  boxShadow: '0 0 10px rgba(0,255,255,0.2)',
                }}
              >
                {tag}
              </motion.span>
            ))}
          </div>
        </div>

        {/* Corner accents */}
        <div
          className="absolute top-0 right-0 w-20 h-20 pointer-events-none"
          style={{
            background: 'linear-gradient(135deg, transparent 50%, rgba(255,0,255,0.2) 50%)',
            clipPath: 'polygon(100% 0, 100% 100%, 0 0)',
          }}
        />
        <div
          className="absolute bottom-0 left-0 w-20 h-20 pointer-events-none"
          style={{
            background: 'linear-gradient(315deg, transparent 50%, rgba(0,255,255,0.2) 50%)',
            clipPath: 'polygon(0 100%, 100% 100%, 0 0)',
          }}
        />
      </div>
      </motion.div>
    </motion.div>
  );
}
