import { motion, useScroll, useTransform } from 'motion/react';

export function ParallaxShapes() {
  const { scrollYProgress } = useScroll();

  const y1 = useTransform(scrollYProgress, [0, 1], [0, 300]);
  const y2 = useTransform(scrollYProgress, [0, 1], [0, -200]);
  const y3 = useTransform(scrollYProgress, [0, 1], [0, 150]);
  const rotate1 = useTransform(scrollYProgress, [0, 1], [0, 360]);
  const rotate2 = useTransform(scrollYProgress, [0, 1], [0, -360]);
  const scale = useTransform(scrollYProgress, [0, 0.5, 1], [1, 1.2, 1]);

  return (
    <div className="fixed inset-0 pointer-events-none z-0 overflow-hidden">
      {/* Hexagon 1 */}
      <motion.div
        style={{ y: y1, rotate: rotate1, scale }}
        className="absolute top-1/4 left-[10%]"
      >
        <svg width="120" height="120" viewBox="0 0 120 120">
          <defs>
            <linearGradient id="hex-gradient-1" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#00ffff" stopOpacity="0.3" />
              <stop offset="100%" stopColor="#ff00ff" stopOpacity="0.1" />
            </linearGradient>
            <filter id="glow-1">
              <feGaussianBlur stdDeviation="4" result="coloredBlur"/>
              <feMerge>
                <feMergeNode in="coloredBlur"/>
                <feMergeNode in="SourceGraphic"/>
              </feMerge>
            </filter>
          </defs>
          <polygon
            points="60,10 100,35 100,75 60,100 20,75 20,35"
            fill="url(#hex-gradient-1)"
            stroke="#00ffff"
            strokeWidth="2"
            filter="url(#glow-1)"
          />
        </svg>
      </motion.div>

      {/* Circle with gradient */}
      <motion.div
        style={{ y: y2, rotate: rotate2 }}
        className="absolute top-1/3 right-[15%]"
      >
        <svg width="100" height="100" viewBox="0 0 100 100">
          <defs>
            <radialGradient id="circle-gradient">
              <stop offset="0%" stopColor="#ff00ff" stopOpacity="0.4" />
              <stop offset="100%" stopColor="#00ff00" stopOpacity="0.1" />
            </radialGradient>
            <filter id="glow-2">
              <feGaussianBlur stdDeviation="3" result="coloredBlur"/>
              <feMerge>
                <feMergeNode in="coloredBlur"/>
                <feMergeNode in="SourceGraphic"/>
              </feMerge>
            </filter>
          </defs>
          <circle
            cx="50"
            cy="50"
            r="40"
            fill="url(#circle-gradient)"
            stroke="#ff00ff"
            strokeWidth="2"
            filter="url(#glow-2)"
          />
        </svg>
      </motion.div>

      {/* Triangle */}
      <motion.div
        style={{ y: y3, rotate: rotate1, scale }}
        className="absolute bottom-1/4 left-[20%]"
      >
        <svg width="100" height="100" viewBox="0 0 100 100">
          <defs>
            <linearGradient id="triangle-gradient" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#00ff00" stopOpacity="0.3" />
              <stop offset="100%" stopColor="#00ffff" stopOpacity="0.1" />
            </linearGradient>
            <filter id="glow-3">
              <feGaussianBlur stdDeviation="3" result="coloredBlur"/>
              <feMerge>
                <feMergeNode in="coloredBlur"/>
                <feMergeNode in="SourceGraphic"/>
              </feMerge>
            </filter>
          </defs>
          <polygon
            points="50,10 90,80 10,80"
            fill="url(#triangle-gradient)"
            stroke="#00ff00"
            strokeWidth="2"
            filter="url(#glow-3)"
          />
        </svg>
      </motion.div>

      {/* Hexagon 2 */}
      <motion.div
        style={{ y: y2, rotate: rotate2 }}
        className="absolute bottom-1/3 right-[20%]"
      >
        <svg width="140" height="140" viewBox="0 0 140 140">
          <defs>
            <linearGradient id="hex-gradient-2" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#ff00ff" stopOpacity="0.25" />
              <stop offset="50%" stopColor="#00ffff" stopOpacity="0.2" />
              <stop offset="100%" stopColor="#00ff00" stopOpacity="0.15" />
            </linearGradient>
          </defs>
          <polygon
            points="70,15 110,40 110,90 70,115 30,90 30,40"
            fill="url(#hex-gradient-2)"
            stroke="#ff00ff"
            strokeWidth="2"
            filter="url(#glow-1)"
          />
        </svg>
      </motion.div>

      {/* Animated ring */}
      <motion.div
        style={{ y: y1, scale }}
        className="absolute top-2/3 left-[70%]"
        animate={{
          rotate: 360,
        }}
        transition={{
          duration: 20,
          repeat: Infinity,
          ease: 'linear',
        }}
      >
        <svg width="90" height="90" viewBox="0 0 90 90">
          <defs>
            <linearGradient id="ring-gradient">
              <stop offset="0%" stopColor="#00ffff" stopOpacity="0.4" />
              <stop offset="100%" stopColor="#ff00ff" stopOpacity="0.2" />
            </linearGradient>
          </defs>
          <circle
            cx="45"
            cy="45"
            r="35"
            fill="none"
            stroke="url(#ring-gradient)"
            strokeWidth="3"
            filter="url(#glow-2)"
          />
          <circle
            cx="45"
            cy="45"
            r="25"
            fill="none"
            stroke="url(#ring-gradient)"
            strokeWidth="2"
            opacity="0.6"
          />
        </svg>
      </motion.div>
    </div>
  );
}
