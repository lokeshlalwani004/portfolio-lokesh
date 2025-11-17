import { useEffect, useState } from 'react';
import { motion, useMotionValue, useSpring } from 'motion/react';

export function MouseTracker3D() {
  const [isClient, setIsClient] = useState(false);
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);

  const smoothMouseX = useSpring(mouseX, { damping: 20, stiffness: 100 });
  const smoothMouseY = useSpring(mouseY, { damping: 20, stiffness: 100 });

  useEffect(() => {
    setIsClient(true);

    const handleMouseMove = (e: MouseEvent) => {
      const { clientX, clientY } = e;
      mouseX.set(clientX);
      mouseY.set(clientY);
    };

    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, [mouseX, mouseY]);

  if (!isClient) return null;

  return (
    <>
      {/* Glow cursor follower */}
      <motion.div
        className="fixed w-96 h-96 rounded-full pointer-events-none z-50 mix-blend-screen"
        style={{
          left: smoothMouseX,
          top: smoothMouseY,
          x: '-50%',
          y: '-50%',
          background: 'radial-gradient(circle, rgba(0,255,255,0.15) 0%, rgba(255,0,255,0.1) 30%, transparent 70%)',
          filter: 'blur(40px)',
        }}
      />

      {/* Small cursor dot */}
      <motion.div
        className="fixed w-4 h-4 rounded-full pointer-events-none z-50"
        style={{
          left: smoothMouseX,
          top: smoothMouseY,
          x: '-50%',
          y: '-50%',
          background: 'radial-gradient(circle, rgba(0,255,255,0.8) 0%, rgba(255,0,255,0.6) 100%)',
          boxShadow: '0 0 20px rgba(0,255,255,0.6), 0 0 40px rgba(255,0,255,0.4)',
        }}
      />
    </>
  );
}
