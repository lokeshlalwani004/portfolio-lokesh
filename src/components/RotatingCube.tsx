import { useEffect, useRef } from 'react';
import { motion } from 'motion/react';

export function RotatingCube() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    canvas.width = 400;
    canvas.height = 400;

    let angleX = 0;
    let angleY = 0;
    let angleZ = 0;

    // Define cube vertices
    const vertices = [
      [-1, -1, -1], [1, -1, -1], [1, 1, -1], [-1, 1, -1],
      [-1, -1, 1], [1, -1, 1], [1, 1, 1], [-1, 1, 1],
    ];

    // Define cube edges
    const edges = [
      [0, 1], [1, 2], [2, 3], [3, 0],
      [4, 5], [5, 6], [6, 7], [7, 4],
      [0, 4], [1, 5], [2, 6], [3, 7],
    ];

    const scale = 60;
    const centerX = canvas.width / 2;
    const centerY = canvas.height / 2;

    function rotateX(point: number[], angle: number): number[] {
      const [x, y, z] = point;
      const cos = Math.cos(angle);
      const sin = Math.sin(angle);
      return [x, y * cos - z * sin, y * sin + z * cos];
    }

    function rotateY(point: number[], angle: number): number[] {
      const [x, y, z] = point;
      const cos = Math.cos(angle);
      const sin = Math.sin(angle);
      return [x * cos + z * sin, y, -x * sin + z * cos];
    }

    function rotateZ(point: number[], angle: number): number[] {
      const [x, y, z] = point;
      const cos = Math.cos(angle);
      const sin = Math.sin(angle);
      return [x * cos - y * sin, x * sin + y * cos, z];
    }

    function project(point: number[]): [number, number] {
      const [x, y, z] = point;
      const distance = 4;
      const perspective = distance / (distance + z);
      return [centerX + x * scale * perspective, centerY + y * scale * perspective];
    }

    function animate() {
      ctx.clearRect(0, 0, canvas.width, canvas.height);

      angleX += 0.005;
      angleY += 0.007;
      angleZ += 0.003;

      const rotatedVertices = vertices.map((vertex) => {
        let point = [...vertex];
        point = rotateX(point, angleX);
        point = rotateY(point, angleY);
        point = rotateZ(point, angleZ);
        return point;
      });

      // Draw edges with gradient
      edges.forEach((edge, index) => {
        const [start, end] = edge;
        const [x1, y1] = project(rotatedVertices[start]);
        const [x2, y2] = project(rotatedVertices[end]);

        const gradient = ctx.createLinearGradient(x1, y1, x2, y2);
        const hue = (index * 30 + angleY * 50) % 360;
        gradient.addColorStop(0, `hsla(${hue}, 100%, 50%, 0.8)`);
        gradient.addColorStop(1, `hsla(${(hue + 60) % 360}, 100%, 50%, 0.8)`);

        ctx.beginPath();
        ctx.moveTo(x1, y1);
        ctx.lineTo(x2, y2);
        ctx.strokeStyle = gradient;
        ctx.lineWidth = 2;
        ctx.shadowBlur = 15;
        ctx.shadowColor = `hsla(${hue}, 100%, 50%, 0.6)`;
        ctx.stroke();
        ctx.shadowBlur = 0;
      });

      // Draw vertices
      rotatedVertices.forEach((vertex, index) => {
        const [x, y] = project(vertex);
        const hue = (index * 45 + angleY * 50) % 360;
        
        ctx.beginPath();
        ctx.arc(x, y, 4, 0, Math.PI * 2);
        ctx.fillStyle = `hsla(${hue}, 100%, 50%, 0.9)`;
        ctx.shadowBlur = 10;
        ctx.shadowColor = `hsla(${hue}, 100%, 50%, 0.8)`;
        ctx.fill();
        ctx.shadowBlur = 0;
      });

      requestAnimationFrame(animate);
    }

    animate();
  }, []);

  return (
    <motion.div
      className="fixed top-20 right-10 pointer-events-none z-10 opacity-30"
      initial={{ opacity: 0, scale: 0 }}
      animate={{ opacity: 0.3, scale: 1 }}
      transition={{ duration: 1, delay: 0.5 }}
    >
      <canvas ref={canvasRef} className="w-[400px] h-[400px]" />
    </motion.div>
  );
}
