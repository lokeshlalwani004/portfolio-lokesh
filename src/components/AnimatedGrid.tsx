import { useEffect, useRef } from 'react';

export function AnimatedGrid() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let animationFrameId: number;

    const setCanvasSize = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };
    setCanvasSize();
    window.addEventListener('resize', setCanvasSize);

    const gridSize = 50;
    let time = 0;

    const animate = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      time += 0.01;

      // Draw perspective grid
      ctx.save();
      
      // Apply 3D perspective transform
      const perspective = 800;
      const centerX = canvas.width / 2;
      const centerY = canvas.height * 0.7;

      for (let i = -10; i <= 10; i++) {
        for (let j = 0; j <= 20; j++) {
          const x1 = i * gridSize;
          const z1 = j * gridSize - time * 50;
          const x2 = (i + 1) * gridSize;
          const z2 = j * gridSize - time * 50;

          // Vertical lines
          if (Math.abs(i) <= 10) {
            const y1 = -50;
            const y2 = -50;

            const scale1 = perspective / (perspective + z1);
            const scale2 = perspective / (perspective + z2);

            const screenX1 = centerX + x1 * scale1;
            const screenY1 = centerY + y1 * scale1;
            const screenX2 = centerX + x1 * scale2;
            const screenY2 = centerY + y1 * scale2;

            if (z1 > 0 && z2 > 0) {
              const opacity = Math.max(0, 1 - z1 / 1000);
              const distanceFromCenter = Math.abs(i) / 10;
              const finalOpacity = opacity * (1 - distanceFromCenter * 0.5);

              ctx.beginPath();
              ctx.moveTo(screenX1, screenY1);
              ctx.lineTo(screenX2, screenY2);
              ctx.strokeStyle = `rgba(0, 255, 255, ${finalOpacity * 0.3})`;
              ctx.lineWidth = 1;
              ctx.stroke();
            }
          }
        }
      }

      // Horizontal lines
      for (let j = 0; j <= 20; j++) {
        const z = j * gridSize - time * 50;
        
        if (z > 0) {
          const scale = perspective / (perspective + z);
          const opacity = Math.max(0, 1 - z / 1000);

          ctx.beginPath();
          
          for (let i = -10; i <= 10; i++) {
            const x = i * gridSize;
            const y = -50;
            const screenX = centerX + x * scale;
            const screenY = centerY + y * scale;

            if (i === -10) {
              ctx.moveTo(screenX, screenY);
            } else {
              ctx.lineTo(screenX, screenY);
            }
          }

          ctx.strokeStyle = `rgba(255, 0, 255, ${opacity * 0.3})`;
          ctx.lineWidth = 1;
          ctx.stroke();
        }
      }

      ctx.restore();

      // Add glowing nodes at intersections
      for (let i = -10; i <= 10; i += 2) {
        for (let j = 0; j <= 20; j += 2) {
          const x = i * gridSize;
          const z = j * gridSize - time * 50;
          const y = -50;

          if (z > 0) {
            const scale = perspective / (perspective + z);
            const screenX = centerX + x * scale;
            const screenY = centerY + y * scale;
            const opacity = Math.max(0, 1 - z / 1000);

            if (opacity > 0.1) {
              const pulse = Math.sin(time * 2 + i + j) * 0.5 + 0.5;
              
              ctx.beginPath();
              ctx.arc(screenX, screenY, 2 * scale, 0, Math.PI * 2);
              ctx.fillStyle = `rgba(0, 255, 0, ${opacity * 0.6 * pulse})`;
              ctx.shadowBlur = 10 * scale;
              ctx.shadowColor = `rgba(0, 255, 0, ${opacity * 0.8})`;
              ctx.fill();
              ctx.shadowBlur = 0;
            }
          }
        }
      }

      animationFrameId = requestAnimationFrame(animate);
    };

    animate();

    return () => {
      window.removeEventListener('resize', setCanvasSize);
      cancelAnimationFrame(animationFrameId);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      className="fixed inset-0 pointer-events-none z-0"
      style={{ opacity: 0.5 }}
    />
  );
}
