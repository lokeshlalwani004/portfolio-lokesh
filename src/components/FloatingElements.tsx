import { motion } from 'motion/react';

export function FloatingElements() {
  const elements = [
    { size: 140, left: '10%', top: '20%', delay: 0 },
    { size: 100, left: '80%', top: '30%', delay: 1 },
    { size: 120, left: '15%', top: '70%', delay: 2 },
    { size: 110, left: '85%', top: '80%', delay: 1.5 },
    { size: 90, left: '50%', top: '15%', delay: 0.5 },
    { size: 130, left: '70%', top: '60%', delay: 2.5 },
    { size: 80, left: '30%', top: '50%', delay: 1.8 },
    { size: 95, left: '60%', top: '10%', delay: 0.8 },
  ];

  return (
    <div className="fixed inset-0 pointer-events-none overflow-hidden z-0">
      {/* Main floating orbs with 3D effect */}
      {elements.map((el, i) => (
        <motion.div
          key={i}
          className="absolute"
          style={{
            left: el.left,
            top: el.top,
            width: el.size,
            height: el.size,
            transformStyle: 'preserve-3d',
            perspective: '1000px',
          }}
          animate={{
            y: [0, -40, 0],
            x: [0, 20, 0],
            rotate: [0, 180, 360],
            z: [0, 30, 0],
            scale: [1, 1.15, 1],
          }}
          transition={{
            duration: 10 + i * 2,
            repeat: Infinity,
            ease: 'easeInOut',
            delay: el.delay,
          }}
        >
          <motion.div
            className="w-full h-full rounded-full relative"
            style={{
              background: `radial-gradient(circle at 30% 30%, ${
                ['rgba(0,255,255,0.2)', 'rgba(255,0,255,0.18)', 'rgba(0,255,0,0.15)'][i % 3]
              } 0%, transparent 70%)`,
              boxShadow: `0 0 80px ${
                ['rgba(0,255,255,0.3)', 'rgba(255,0,255,0.25)', 'rgba(0,255,0,0.25)'][i % 3]
              }`,
              backdropFilter: 'blur(3px)',
            }}
            animate={{
              boxShadow: [
                `0 0 60px ${['rgba(0,255,255,0.2)', 'rgba(255,0,255,0.2)', 'rgba(0,255,0,0.2)'][i % 3]}`,
                `0 0 100px ${['rgba(0,255,255,0.4)', 'rgba(255,0,255,0.35)', 'rgba(0,255,0,0.35)'][i % 3]}`,
                `0 0 60px ${['rgba(0,255,255,0.2)', 'rgba(255,0,255,0.2)', 'rgba(0,255,0,0.2)'][i % 3]}`,
              ],
            }}
            transition={{
              duration: 3 + i * 0.5,
              repeat: Infinity,
              ease: 'easeInOut',
            }}
          />
        </motion.div>
      ))}

      {/* Floating geometric shapes with 3D transforms */}
      {[...Array(10)].map((_, i) => {
        const shapeSize = 50 + Math.random() * 50;
        const shapeType = i % 4;
        
        return (
          <motion.div
            key={`shape-${i}`}
            className="absolute"
            style={{
              left: `${5 + Math.random() * 90}%`,
              top: `${5 + Math.random() * 90}%`,
              width: shapeSize,
              height: shapeSize,
              transformStyle: 'preserve-3d',
            }}
            animate={{
              y: [0, -60, 0],
              x: [0, 25, 0],
              rotate: [0, 360],
              rotateX: [0, 180, 360],
              rotateY: [0, 180, 360],
              scale: [1, 1.3, 1],
              z: [0, 40, 0],
            }}
            transition={{
              duration: 12 + i * 2,
              repeat: Infinity,
              ease: 'linear',
              delay: i * 0.6,
            }}
          >
            {shapeType === 0 && (
              // Hexagon
              <svg viewBox="0 0 100 100" className="w-full h-full">
                <polygon
                  points="50,10 90,30 90,70 50,90 10,70 10,30"
                  fill="none"
                  stroke={['#ff00ff', '#00ffff', '#00ff00'][i % 3]}
                  strokeWidth="2"
                  opacity="0.2"
                  style={{
                    filter: `drop-shadow(0 0 10px ${['#ff00ff', '#00ffff', '#00ff00'][i % 3]}66)`,
                  }}
                />
              </svg>
            )}
            {shapeType === 1 && (
              // Triangle
              <svg viewBox="0 0 100 100" className="w-full h-full">
                <polygon
                  points="50,10 90,80 10,80"
                  fill="none"
                  stroke={['#00ffff', '#00ff00', '#ff00ff'][i % 3]}
                  strokeWidth="2"
                  opacity="0.2"
                  style={{
                    filter: `drop-shadow(0 0 10px ${['#00ffff', '#00ff00', '#ff00ff'][i % 3]}66)`,
                  }}
                />
              </svg>
            )}
            {shapeType === 2 && (
              // Square
              <div
                className="w-full h-full border-2"
                style={{
                  borderColor: ['#00ff00', '#ff00ff', '#00ffff'][i % 3],
                  opacity: 0.2,
                  boxShadow: `0 0 20px ${['#00ff00', '#ff00ff', '#00ffff'][i % 3]}55`,
                }}
              />
            )}
            {shapeType === 3 && (
              // Circle
              <div
                className="w-full h-full rounded-full border-2"
                style={{
                  borderColor: ['#ff00ff', '#00ff00', '#00ffff'][i % 3],
                  opacity: 0.2,
                  boxShadow: `0 0 20px ${['#ff00ff', '#00ff00', '#00ffff'][i % 3]}55`,
                }}
              />
            )}
          </motion.div>
        );
      })}

      {/* Pulsing gradient rings */}
      {Array.from({ length: 5 }, (_, i) => (
        <motion.div
          key={`ring-${i}`}
          className="absolute rounded-full"
          style={{
            width: 150 + i * 30,
            height: 150 + i * 30,
            left: `${25 + i * 12}%`,
            top: `${40 + i * 8}%`,
            border: '2px solid',
            borderColor: ['#00ffff', '#ff00ff', '#00ff00', '#ffff00', '#00ffff'][i],
            opacity: 0.15,
            filter: `blur(${2 + i}px)`,
          }}
          animate={{
            scale: [1, 1.4, 1],
            opacity: [0.1, 0.25, 0.1],
            rotate: [0, 180, 360],
          }}
          transition={{
            duration: 6 + i * 1.5,
            delay: i * 0.8,
            repeat: Infinity,
            ease: 'easeInOut',
          }}
        />
      ))}
    </div>
  );
}
