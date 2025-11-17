import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Toaster } from './components/ui/sonner';
import { ParticleField } from './components/ParticleField';
import { FloatingElements } from './components/FloatingElements';
import { AnimatedBackground } from './components/AnimatedBackground';
import { RotatingCube } from './components/RotatingCube';
import { ParallaxShapes } from './components/ParallaxShapes';
import { MouseTracker3D } from './components/MouseTracker3D';
import { AnimatedGrid } from './components/AnimatedGrid';
import { DNAHelix } from './components/DNAHelix';
import { Hero } from './components/Hero';
import { About } from './components/About';
import { ProjectCard } from './components/ProjectCard';
import { ProjectModal } from './components/ProjectModal';
import { Contact } from './components/Contact';

import groceryImage from 'figma:asset/1c4bcb1c703c2305da467c169631e7924bf0337d.png';
import kitkatImage from 'figma:asset/db3c2b77086e16fc202e4ce76b80e62d75a0edd5.png';

const projects = [
  {
    title: 'Brand Deck KitKat',
    description: 'Professional brand presentation deck showcasing KitKat brand identity and design system',
    image: kitkatImage,
    tags: ['Figma', 'Photoshop', 'Branding'],
    demoUrl: 'https://brandkitkat-k9et.vercel.app/',
    longDescription: 'A comprehensive brand deck for KitKat created using Figma and Photoshop, featuring brand guidelines, visual identity, color palettes, and design principles.',
    features: [
      'Brand identity system',
      'Visual guidelines',
      'Color palette design',
      'Typography standards',
      'Logo variations',
      'Professional presentation'
    ],
  },
  {
    title: 'Next-Gen AI Grocery Platform',
    description: 'AI-powered grocery shopping platform with personalized recommendations and nutrition tracking',
    image: groceryImage,
    tags: ['React', 'Next.js', 'AI/ML', 'TypeScript'],
    demoUrl: 'https://next-gen-ai-grocery-platform.vercel.app/',
    codeUrl: 'https://github.com/lokeshlalwani004/Next-Gen-Ai-Grocery-Platform',
    longDescription: 'An innovative grocery shopping platform powered by AI, featuring smart recommendations, budget tracking, nutrition monitoring, and gamification elements for an enhanced shopping experience.',
    features: [
      'AI-powered smart suggestions',
      'Personalized shopping insights',
      'Budget tracking & analytics',
      'Nutrition monitoring dashboard',
      'Gamification with user levels',
      'Weekly spending analytics',
      'Smart inventory tracking',
      'Dark mode interface',
      'Voice search integration',
      'Meal planning assistance'
    ],
  },
  {
    title: 'Netflix Clone',
    description: 'Modern streaming platform UI with responsive design and interactive components',
    image: 'https://images.unsplash.com/photo-1522869635100-9f4c5e86aa37?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1080',
    tags: ['Figma', 'UI/UX Design'],
    demoUrl: 'https://www.figma.com/proto/ySyeQ59WPwtdL2yQEGJZ44/Netflix-clone?page-id=0%3A1&node-id=1-86&p=f&viewport=191%2C57%2C0.42&t=FQqx0yHIdJjWz9HV-1&scaling=scale-down&content-scaling=fixed&starting-point-node-id=1%3A182',
    codeUrl: 'https://www.figma.com/design/ySyeQ59WPwtdL2yQEGJZ44/Untitled?node-id=0-1&t=JW5n3NatX9yqAwVn-1',
    longDescription: 'A comprehensive Netflix UI clone featuring a modern streaming interface with responsive design patterns and interactive components built in Figma.',
    features: [
      'Responsive streaming interface',
      'Interactive movie cards',
      'Dynamic content sections',
      'Modern navigation system',
      'Prototype interactions',
      'Clean UI patterns'
    ],
  },
  {
    title: 'Beauty Product E-commerce',
    description: 'Elegant e-commerce website for beauty products with modern shopping experience',
    image: 'https://images.unsplash.com/photo-1596462502278-27bfdc403348?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1080',
    tags: ['Figma', 'E-commerce', 'UI/UX'],
    demoUrl: 'https://www.figma.com/proto/HCWHyUIaWYZ4bxrNhXP4Vf/Beauty-product?page-id=0%3A1&node-id=1-8795&p=f&viewport=440%2C299%2C0.15&t=k5Cl3amqN4yolLeJ-1&scaling=min-zoom&content-scaling=fixed',
    codeUrl: 'https://www.figma.com/design/HCWHyUIaWYZ4bxrNhXP4Vf/Beauty-product?node-id=0-1&t=HQgVP4r6Ww4z5zEb-1',
    longDescription: 'A beautifully designed e-commerce platform for beauty products featuring elegant layouts, product showcases, and seamless shopping experience.',
    features: [
      'Product gallery layouts',
      'Shopping cart interface',
      'Product detail pages',
      'Checkout flow design',
      'Responsive design system',
      'Brand-focused aesthetics'
    ],
  },
  {
    title: 'Global Trend Design Creative Canvas',
    description: 'Modern creative design interface showcasing global trends and patterns',
    image: 'https://images.unsplash.com/photo-1758598497320-bda657bf157b?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjcmVhdGl2ZSUyMGRlc2lnbiUyMGNhbnZhcyUyMGludGVyZmFjZXxlbnwxfHx8fDE3NjMzMzQzNzZ8MA&ixlib=rb-4.1.0&q=80&w=1080',
    tags: ['Figma', 'UI/UX Design'],
    demoUrl: 'https://keep-line-80432642.figma.site',
    longDescription: 'A creative canvas showcasing modern design trends with innovative layouts and contemporary visual patterns.',
    features: [
      'Global design trends',
      'Creative layouts',
      'Modern typography',
      'Pattern systems',
      'Visual hierarchy',
      'Contemporary aesthetics'
    ],
  },
  {
    title: 'Secure Bank Redesigned Login Page',
    description: 'Modern and secure bank login page with enhanced user experience',
    image: 'https://images.unsplash.com/photo-1563986768609-322da13575f3?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1080',
    tags: ['Figma', 'UI/UX', 'Banking'],
    demoUrl: 'https://step-myrtle-66488266.figma.site',
    longDescription: 'A redesigned bank login interface focusing on security, user experience, and modern banking patterns.',
    features: [
      'Secure authentication flow',
      'Modern banking UI',
      'Enhanced user experience',
      'Security-first design',
      'Accessibility standards',
      'Trust-building elements'
    ],
  },
  {
    title: 'Social Media Post',
    description: 'Creative social media post designs with vibrant graphics and branding',
    image: 'https://images.unsplash.com/photo-1759215524484-89c8d7ae28f2?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxzb2NpYWwlMjBtZWRpYSUyMGdyYXBoaWNzJTIwcG9zdHxlbnwxfHx8fDE3NjMzMzQzNzZ8MA&ixlib=rb-4.1.0&q=80&w=1080',
    tags: ['Photoshop', 'Figma', 'Design'],
    demoUrl: 'https://uneven-yang-99151013.figma.site',
    longDescription: 'Eye-catching social media post designs created with Photoshop and Figma, featuring vibrant graphics and strong brand presence.',
    features: [
      'Social media templates',
      'Brand consistency',
      'Vibrant color schemes',
      'Typography systems',
      'Visual storytelling',
      'Engagement-focused design'
    ],
  },
  {
    title: 'Transform Your Team',
    description: 'Professional workflow transformation interface for team collaboration and productivity',
    image: 'https://images.unsplash.com/photo-1552664730-d307ca884978?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1080',
    tags: ['Figma', 'UI/UX'],
    demoUrl: 'https://puppet-like-18819249.figma.site',
    longDescription: 'A comprehensive team collaboration platform design featuring workflow optimization and productivity enhancement tools.',
    features: [
      'Team collaboration tools',
      'Workflow visualization',
      'Productivity dashboards',
      'Project management UI',
      'Communication interfaces',
      'Performance tracking'
    ],
  },
  {
    title: 'Image Gallery',
    description: 'A responsive image gallery with smooth animations and grid layout',
    image: 'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1080',
    tags: ['HTML', 'CSS', 'JavaScript'],
    demoUrl: 'file:///D:/Lokesh%20data/Programming/HTML/image%20gallery%20project/imagegallery.html',
    codeUrl: 'https://github.com/lokeshlalwani004/CodeAlpha_imagegallery.git',
    longDescription: 'An elegant image gallery featuring responsive grid layouts, smooth transitions, and interactive hover effects.',
    features: [
      'Responsive grid layout',
      'Smooth animations',
      'Hover effects',
      'Lightbox functionality',
      'Mobile-friendly design',
      'Performance optimized'
    ],
  },
  {
    title: 'Audio Player',
    description: 'Interactive music player with modern controls, playlist, and visualizer',
    image: 'https://images.unsplash.com/photo-1762222687051-4c9926eba36d?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtdXNpYyUyMHBsYXllciUyMGludGVyZmFjZXxlbnwxfHx8fDE3NjMzMzAwNDl8MA&ixlib=rb-4.1.0&q=80&w=1080',
    tags: ['HTML', 'CSS', 'JavaScript'],
    demoUrl: 'file:///D:/Lokesh%20data/Programming/HTML/music.html',
    codeUrl: 'https://github.com/lokeshlalwani004/CodeAlpha_musicplayer.git',
    longDescription: 'A feature-rich audio player with modern playback controls, playlist management, and audio visualization capabilities.',
    features: [
      'Custom audio controls',
      'Playlist management',
      'Progress tracking',
      'Volume control',
      'Modern UI design',
      'Responsive layout'
    ],
  },
  {
    title: 'Amazon Clone',
    description: 'E-commerce website clone with product listings and cart functionality',
    image: 'https://images.unsplash.com/photo-1523474253046-8cd2748b5fd2?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1080',
    tags: ['HTML', 'CSS', 'JavaScript', 'React'],
    demoUrl: 'https://amazon-clone-7s3v.vercel.app/',
    codeUrl: 'https://github.com/lokeshlalwani004/Amazon-Clone.git',
    longDescription: 'A comprehensive Amazon website clone featuring product browsing, search functionality, and shopping cart implementation.',
    features: [
      'Product catalog',
      'Shopping cart',
      'Search functionality',
      'Product filtering',
      'Responsive design',
      'User-friendly interface'
    ],
  },
  {
    title: 'Instagram Login Page',
    description: 'Pixel-perfect recreation of Instagram login interface',
    image: 'https://images.unsplash.com/photo-1611162617213-7d7a39e9b1d7?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1080',
    tags: ['HTML', 'CSS', 'JavaScript'],
    demoUrl: 'https://instagram-login-page-nine.vercel.app/',
    longDescription: 'An accurate recreation of Instagram\'s login page with attention to detail and modern authentication UI patterns.',
    features: [
      'Authentic Instagram UI',
      'Form validation',
      'Responsive design',
      'Modern authentication',
      'Clean code structure',
      'Cross-browser compatible'
    ],
  },
  {
    title: 'Luxe Commerce',
    description: 'Premium e-commerce platform with elegant design and shopping features',
    image: 'https://images.unsplash.com/photo-1441986300917-64674bd600d8?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1080',
    tags: ['HTML', 'CSS', 'JavaScript', 'React'],
    demoUrl: 'https://e-commerce-web-chi-coral.vercel.app/',
    codeUrl: 'https://github.com/lokeshlalwani004/luxe-commerce',
    longDescription: 'A luxury e-commerce platform featuring premium product displays, sophisticated shopping experience, and elegant design patterns.',
    features: [
      'Premium product showcase',
      'Advanced filtering',
      'Shopping cart system',
      'Elegant animations',
      'Responsive layouts',
      'Modern checkout flow'
    ],
  },
  {
    title: 'Expense Calculator',
    description: 'Financial calculator application for expense tracking and management',
    image: 'https://images.unsplash.com/photo-1554224155-6726b3ff858f?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1080',
    tags: ['HTML', 'CSS', 'JavaScript'],
    demoUrl: 'https://calculator-tau-nine-47.vercel.app/',
    codeUrl: 'https://github.com/lokeshlalwani004/CodeAlpha_calculator.git',
    longDescription: 'A practical expense calculator application for tracking finances, calculating totals, and managing personal budgets.',
    features: [
      'Mathematical operations',
      'Clean interface',
      'Responsive design',
      'Keyboard support',
      'Error handling',
      'User-friendly layout'
    ],
  },
];

export default function App() {
  const [selectedProject, setSelectedProject] = useState<typeof projects[0] | null>(null);
  const [isModalOpen, setIsModalOpen] = useState(false);

  const openProject = (project: typeof projects[0]) => {
    setSelectedProject(project);
    setIsModalOpen(true);
  };

  const closeProject = () => {
    setIsModalOpen(false);
    setTimeout(() => setSelectedProject(null), 300);
  };

  return (
    <div className="min-h-screen bg-black text-white overflow-x-hidden">
      <Toaster position="top-right" theme="dark" />
      
      {/* Background effects */}
      <AnimatedBackground />
      <AnimatedGrid />
      <ParticleField />
      <FloatingElements />
      <ParallaxShapes />
      <DNAHelix />
      
      {/* Mouse tracker */}
      <MouseTracker3D />
      
      {/* 3D Rotating Cube */}
      <RotatingCube />

      {/* Gradient background */}
      <div
        className="fixed inset-0 pointer-events-none"
        style={{
          background: 'radial-gradient(circle at 50% 50%, rgba(0,50,100,0.3) 0%, transparent 50%)',
        }}
      />

      {/* Main content */}
      <div className="relative z-10">
        <Hero />

        <About />

        {/* Projects section */}
        <section className="relative py-32 px-6" id="projects">
          <div className="max-w-7xl mx-auto">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
              className="text-center mb-20"
            >
              <h2
                className="text-5xl md:text-7xl mb-6"
                style={{
                  background: 'linear-gradient(90deg, #00ff00, #00ffff)',
                  WebkitBackgroundClip: 'text',
                  WebkitTextFillColor: 'transparent',
                  backgroundClip: 'text',
                  textShadow: '0 0 40px rgba(0,255,255,0.3)',
                }}
              >
                Featured Projects
              </h2>
              <motion.p
                className="text-xl text-gray-300"
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                viewport={{ once: true }}
                transition={{ delay: 0.3 }}
              >
                A showcase of my frontend development and UI/UX design work
              </motion.p>
            </motion.div>

            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
              {projects.map((project, i) => (
                <ProjectCard
                  key={i}
                  {...project}
                  onClick={() => openProject(project)}
                />
              ))}
            </div>
          </div>
        </section>

        <Contact />
      </div>

      {/* Project modal */}
      <ProjectModal
        isOpen={isModalOpen}
        onClose={closeProject}
        project={selectedProject}
      />

      {/* Scanline effect */}
      <div
        className="fixed inset-0 pointer-events-none z-50"
        style={{
          background: 'repeating-linear-gradient(0deg, rgba(0,255,255,0.03) 0px, transparent 2px)',
          opacity: 0.1,
        }}
      />
    </div>
  );
}
