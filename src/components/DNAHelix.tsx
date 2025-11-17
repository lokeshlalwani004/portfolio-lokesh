import { useEffect, useRef } from 'react';

export function DNAHelix() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    canvas.width = 300;
    canvas.height = 600;

    let time = 0;
    const particles: Array<{
      angle: number;
      y: number;
      side: number;
    }> = [];

    // Create DNA strands
    for (let i = 0; i < 40; i++) {
      particles.push({
        angle: (i / 40) * Math.PI * 4,
        y: i * 15,
        side: 0,
      });
      particles.push({
        angle: (i / 40) * Math.PI * 4 + Math.PI,
        y: i * 15,
        side: 1,
      });
    }

    function animate() {
      if (!ctx || !canvas) return;
      
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      time += 0.02;

      const centerX = canvas.width / 2;
      const radius = 80;

      // Draw connections
      for (let i = 0; i < particles.length - 2; i += 2) {
        const p1 = particles[i];
        const p2 = particles[i + 1];

        const angle1 = p1.angle + time;
        const angle2 = p2.angle + time;

        const x1 = centerX + Math.cos(angle1) * radius;
        const y1 = p1.y - (time * 30) % 600;
        
        const x2 = centerX + Math.cos(angle2) * radius;
        const y2 = p2.y - (time * 30) % 600;

        if (y1 > 0 && y1 < canvas.height && y2 > 0 && y2 < canvas.height) {
          // Draw connection line
          const gradient = ctx.createLinearGradient(x1, y1, x2, y2);
          gradient.addColorStop(0, 'rgba(0, 255, 255, 0.4)');
          gradient.addColorStop(1, 'rgba(255, 0, 255, 0.4)');
          
          ctx.beginPath();
          ctx.moveTo(x1, y1);
          ctx.lineTo(x2, y2);
          ctx.strokeStyle = gradient;
          ctx.lineWidth = 2;
          ctx.shadowBlur = 10;
          ctx.shadowColor = 'rgba(0, 255, 255, 0.5)';
          ctx.stroke();
          ctx.shadowBlur = 0;
        }
      }

      // Draw particles
      particles.forEach((particle) => {
        const angle = particle.angle + time;
        const x = centerX + Math.cos(angle) * radius;
        const y = particle.y - (time * 30) % 600;

        if (y > -20 && y < canvas.height + 20) {
          const opacity = 1 - Math.abs(y - canvas.height / 2) / (canvas.height / 2);
          const color = particle.side === 0 ? '0, 255, 255' : '255, 0, 255';

          ctx.beginPath();
          ctx.arc(x, y, 4, 0, Math.PI * 2);
          ctx.fillStyle = `rgba(${color}, ${opacity})`;
          ctx.shadowBlur = 15;
          ctx.shadowColor = `rgba(${color}, 0.8)`;
          ctx.fill();
          ctx.shadowBlur = 0;

          // Inner glow
          ctx.beginPath();
          ctx.arc(x, y, 2, 0, Math.PI * 2);
          ctx.fillStyle = '#ffffff';
          ctx.fill();
        }
      });

      requestAnimationFrame(animate);
    }

    animate();
  }, []);

  return (
    <div className="fixed left-10 top-1/2 -translate-y-1/2 pointer-events-none z-0 opacity-20 hidden lg:block">
      <canvas ref={canvasRef} className="w-[300px] h-[600px]" />
    </div>
  );
}
