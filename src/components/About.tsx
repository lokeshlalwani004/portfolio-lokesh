import { motion } from 'motion/react';
import { Code2, Palette, Figma, Brush } from 'lucide-react';

export function About() {
  const skills = [
    { 
      name: 'HTML & CSS3', 
      level: 95,
      icon: Code2,
      color: '#00ffff'
    },
    { 
      name: 'JavaScript', 
      level: 90,
      icon: Code2,
      color: '#00ff00'
    },
    { 
      name: 'Tailwind CSS', 
      level: 88,
      icon: Code2,
      color: '#ff00ff'
    },
    { 
      name: 'Adobe Photoshop', 
      level: 90,
      icon: Brush,
      color: '#00ffff'
    },
    { 
      name: 'Figma', 
      level: 85,
      icon: Figma,
      color: '#ff00ff'
    },
    { 
      name: 'Adobe Illustrator', 
      level: 82,
      icon: Palette,
      color: '#ffff00'
    },
    { 
      name: 'Canva', 
      level: 87,
      icon: Palette,
      color: '#00ff00'
    },
    { 
      name: 'React', 
      level: 85,
      icon: Code2,
      color: '#00ffff'
    },
  ];

  return (
    <section className="relative py-32 px-6" id="about">
      <div className="max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="text-center mb-20"
        >
          <motion.h2
            className="text-5xl md:text-7xl mb-6"
            style={{
              background: 'linear-gradient(90deg, #00ffff, #ff00ff)',
              WebkitBackgroundClip: 'text',
              WebkitTextFillColor: 'transparent',
              backgroundClip: 'text',
              textShadow: '0 0 40px rgba(0,255,255,0.3)',
            }}
          >
            About Me
          </motion.h2>
          <motion.p
            className="text-xl text-gray-300 max-w-3xl mx-auto mb-4"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.3 }}
          >
            I'm a passionate Frontend Developer and UI/UX Designer currently pursuing my degree at Chandigarh University, graduating in 2026.
          </motion.p>
          <motion.p
            className="text-lg text-gray-400 max-w-3xl mx-auto"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.4 }}
          >
            I specialize in creating beautiful, responsive web applications and engaging user interfaces using modern technologies and design tools.
          </motion.p>
        </motion.div>

        {/* Skills Grid */}
        <div className="mb-20">
          <motion.h3
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-3xl md:text-4xl text-center mb-12"
            style={{
              background: 'linear-gradient(90deg, #00ff00, #00ffff)',
              WebkitBackgroundClip: 'text',
              WebkitTextFillColor: 'transparent',
              backgroundClip: 'text',
            }}
          >
            Skills & Technologies
          </motion.h3>
          
          <div className="grid md:grid-cols-2 gap-6">
            {skills.map((skill, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, x: i % 2 === 0 ? -30 : 30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1, duration: 0.6 }}
                className="relative p-6 rounded-2xl group"
                style={{
                  background: 'rgba(0,0,0,0.6)',
                  border: '1px solid rgba(0,255,255,0.2)',
                  backdropFilter: 'blur(10px)',
                }}
              >
                {/* Glow on hover */}
                <motion.div
                  className="absolute inset-0 rounded-2xl pointer-events-none"
                  initial={{ opacity: 0 }}
                  whileHover={{ opacity: 1 }}
                  style={{
                    background: 'radial-gradient(circle at center, rgba(0,255,255,0.1) 0%, transparent 70%)',
                    boxShadow: '0 0 40px rgba(0,255,255,0.3)',
                  }}
                />

                <div className="flex items-center justify-between mb-3 relative z-10">
                  <div className="flex items-center gap-3">
                    <skill.icon
                      className="w-6 h-6"
                      style={{
                        color: skill.color,
                        filter: `drop-shadow(0 0 8px ${skill.color}80)`,
                      }}
                    />
                    <h4
                      className="text-lg"
                      style={{
                        color: skill.color,
                      }}
                    >
                      {skill.name}
                    </h4>
                  </div>
                  <span
                    className="text-sm"
                    style={{
                      color: skill.color,
                    }}
                  >
                    {skill.level}%
                  </span>
                </div>

                {/* Progress bar */}
                <div
                  className="relative h-2 rounded-full overflow-hidden"
                  style={{
                    background: 'rgba(255,255,255,0.1)',
                  }}
                >
                  <motion.div
                    initial={{ width: 0 }}
                    whileInView={{ width: `${skill.level}%` }}
                    viewport={{ once: true }}
                    transition={{ duration: 1, delay: i * 0.1 }}
                    className="h-full rounded-full relative"
                    style={{
                      background: `linear-gradient(90deg, ${skill.color}, ${skill.color}dd)`,
                      boxShadow: `0 0 10px ${skill.color}80`,
                    }}
                  >
                    <motion.div
                      className="absolute inset-0"
                      style={{
                        background: 'linear-gradient(90deg, transparent, rgba(255,255,255,0.3), transparent)',
                      }}
                      animate={{
                        x: ['-100%', '200%'],
                      }}
                      transition={{
                        duration: 2,
                        repeat: Infinity,
                        ease: 'linear',
                      }}
                    />
                  </motion.div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>

        {/* Education & Stats */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.3 }}
          className="mt-20 grid grid-cols-1 md:grid-cols-3 gap-6"
        >
          <motion.div
            whileHover={{ scale: 1.05, y: -5 }}
            className="text-center p-8 rounded-xl"
            style={{
              background: 'rgba(0,255,255,0.05)',
              border: '1px solid rgba(0,255,255,0.2)',
            }}
          >
            <motion.div
              className="text-4xl md:text-5xl mb-2"
              style={{
                background: 'linear-gradient(90deg, #ff00ff, #00ffff)',
                WebkitBackgroundClip: 'text',
                WebkitTextFillColor: 'transparent',
                backgroundClip: 'text',
              }}
            >
              14+
            </motion.div>
            <div className="text-gray-400">Projects Completed</div>
          </motion.div>

          <motion.div
            whileHover={{ scale: 1.05, y: -5 }}
            className="text-center p-8 rounded-xl"
            style={{
              background: 'rgba(0,255,255,0.05)',
              border: '1px solid rgba(0,255,255,0.2)',
            }}
          >
            <motion.div
              className="text-4xl md:text-5xl mb-2"
              style={{
                background: 'linear-gradient(90deg, #00ff00, #ffff00)',
                WebkitBackgroundClip: 'text',
                WebkitTextFillColor: 'transparent',
                backgroundClip: 'text',
              }}
            >
              2026
            </motion.div>
            <div className="text-gray-400">Expected Graduation</div>
          </motion.div>

          <motion.div
            whileHover={{ scale: 1.05, y: -5 }}
            className="text-center p-8 rounded-xl"
            style={{
              background: 'rgba(0,255,255,0.05)',
              border: '1px solid rgba(0,255,255,0.2)',
            }}
          >
            <motion.div
              className="text-4xl md:text-5xl mb-2"
              style={{
                background: 'linear-gradient(90deg, #00ffff, #ff00ff)',
                WebkitBackgroundClip: 'text',
                WebkitTextFillColor: 'transparent',
                backgroundClip: 'text',
              }}
            >
              100%
            </motion.div>
            <div className="text-gray-400">Passion & Dedication</div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
