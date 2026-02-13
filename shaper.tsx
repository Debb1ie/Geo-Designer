import React, { useState, useEffect, useRef } from 'react';
import { motion, useScroll, useTransform, useSpring, useMotionValue } from 'framer-motion';

const FrontendDesignerPortfolio = () => {
  const [activeProject, setActiveProject] = useState(null);
  const [cursorVariant, setCursorVariant] = useState('default');
  const containerRef = useRef(null);
  const { scrollYProgress } = useScroll();
  
  const scaleProgress = useTransform(scrollYProgress, [0, 1], [1, 1.5]);
  const rotateProgress = useTransform(scrollYProgress, [0, 1], [0, 720]);

  const projects = [
    {
      id: 1,
      title: "E-Commerce Platform",
      tech: "React, Three.js, GSAP",
      description: "Interactive 3D product showcase with real-time configurator",
      color: "#FF3366",
      gradient: "from-pink-500 via-purple-500 to-indigo-500",
      shapes: ["cube", "sphere"],
      image: "🛍️"
    },
    {
      id: 2,
      title: "Music Visualizer",
      tech: "WebGL, Web Audio API, Canvas",
      description: "Real-time audio visualization with particle systems",
      color: "#00F5FF",
      gradient: "from-cyan-400 via-blue-500 to-purple-600",
      shapes: ["wave", "particles"],
      image: "🎵"
    },
    {
      id: 3,
      title: "Dashboard Analytics",
      tech: "D3.js, React, TypeScript",
      description: "Data visualization suite with interactive charts",
      color: "#FFD700",
      gradient: "from-yellow-400 via-orange-500 to-red-500",
      shapes: ["graph", "grid"],
      image: "📊"
    },
    {
      id: 4,
      title: "Portfolio CMS",
      tech: "Next.js, Framer Motion, Tailwind",
      description: "Creative portfolio builder with drag-and-drop interface",
      color: "#7B2FFF",
      gradient: "from-purple-600 via-pink-500 to-red-500",
      shapes: ["layers", "frame"],
      image: "🎨"
    },
    {
      id: 5,
      title: "Social Platform",
      tech: "React Native, WebSocket, Node",
      description: "Real-time collaborative design workspace",
      color: "#00FF87",
      gradient: "from-green-400 via-emerald-500 to-teal-600",
      shapes: ["network", "nodes"],
      image: "💬"
    },
    {
      id: 6,
      title: "AI Design Tool",
      tech: "TensorFlow.js, Canvas, React",
      description: "Machine learning powered design assistant",
      color: "#FF6B35",
      gradient: "from-orange-500 via-red-500 to-pink-600",
      shapes: ["neural", "brain"],
      image: "🤖"
    }
  ];

  const skills = [
    { name: "React & Next.js", level: 95, color: "#61DAFB" },
    { name: "Three.js & WebGL", level: 88, color: "#FF3366" },
    { name: "GSAP & Framer Motion", level: 92, color: "#00FF87" },
    { name: "TypeScript", level: 90, color: "#3178C6" },
    { name: "Canvas & SVG", level: 85, color: "#FFD700" },
    { name: "Tailwind & CSS", level: 93, color: "#06B6D4" }
  ];

  return (
    <div 
      ref={containerRef}
      className="relative min-h-screen bg-gradient-to-br from-slate-950 via-purple-950 to-slate-950 text-white overflow-hidden"
    >

      {/* Dynamic Background Shapes */}
      <div className="fixed inset-0 overflow-hidden pointer-events-none z-0">
        <motion.div
          className="absolute top-20 left-20 w-64 h-64 rounded-full bg-gradient-to-r from-cyan-500/20 to-blue-500/20 blur-3xl pointer-events-none"
          animate={{
            scale: [1, 1.1, 1],
            x: [0, 30, 0],
            y: [0, -20, 0],
          }}
          transition={{ duration: 15, repeat: Infinity, ease: "easeInOut" }}
        />
        <motion.div
          className="absolute top-1/3 right-20 w-96 h-96 rounded-full bg-gradient-to-r from-purple-500/20 to-pink-500/20 blur-3xl pointer-events-none"
          animate={{
            scale: [1, 1.15, 1],
            x: [0, -30, 0],
            y: [0, 40, 0],
          }}
          transition={{ duration: 18, repeat: Infinity, ease: "easeInOut" }}
        />
        <motion.div
          className="absolute bottom-20 left-1/3 w-80 h-80 rounded-full bg-gradient-to-r from-orange-500/20 to-yellow-500/20 blur-3xl pointer-events-none"
          animate={{
            scale: [1, 1.2, 1],
            rotate: [0, 90, 180],
          }}
          transition={{ duration: 25, repeat: Infinity, ease: "easeInOut" }}
        />
      </div>

      {/* Floating Geometric Shapes */}
      <div className="fixed inset-0 pointer-events-none z-0">
        {[...Array(12)].map((_, i) => (
          <motion.div
            key={i}
            className="absolute pointer-events-none"
            style={{
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
            }}
            animate={{
              y: [0, -50, 0],
              x: [0, 30, 0],
              rotate: [0, 180],
            }}
            transition={{
              duration: 20 + i * 3,
              repeat: Infinity,
              ease: "easeInOut",
              delay: i * 0.5
            }}
          >
            <div className="pointer-events-none">
              <GeometricShape type={i % 5} color={['#FF3366', '#00F5FF', '#FFD700', '#7B2FFF', '#00FF87'][i % 5]} />
            </div>
          </motion.div>
        ))}
      </div>

      {/* Hero Section */}
      <section className="relative min-h-screen flex items-center justify-center px-8 pt-20">
        <div className="max-w-7xl w-full z-10">
          <motion.div
            initial={{ opacity: 0, y: 100 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, ease: [0.6, 0.05, 0.01, 0.9] }}
            className="text-center"
          >
            {/* Animated Badge */}
            <motion.div
              className="inline-flex items-center gap-3 px-6 py-3 rounded-full bg-white/5 backdrop-blur-sm border border-white/10 mb-8"
              whileHover={{ scale: 1.05 }}
              animate={{
                boxShadow: [
                  "0 0 20px rgba(255,51,102,0.3)",
                  "0 0 40px rgba(0,245,255,0.3)",
                  "0 0 20px rgba(255,51,102,0.3)",
                ]
              }}
              transition={{ duration: 3, repeat: Infinity }}
            >
              <motion.div
                className="w-3 h-3 rounded-full bg-gradient-to-r from-green-400 to-emerald-500"
                animate={{ scale: [1, 1.2, 1] }}
                transition={{ duration: 2, repeat: Infinity }}
              />
              <span className="text-sm font-medium tracking-wider">AVAILABLE FOR PROJECTS</span>
            </motion.div>

            {/* Main Heading */}
            <h1 className="text-[8vw] md:text-[10vw] font-black leading-none mb-8 tracking-tight">
              <motion.span 
                className="block bg-gradient-to-r from-cyan-400 via-purple-500 to-pink-500 bg-clip-text text-transparent"
                animate={{
                  backgroundPosition: ['0%', '100%', '0%'],
                }}
                transition={{ duration: 5, repeat: Infinity, ease: "linear" }}
                style={{ backgroundSize: '200% 200%' }}
              >
                CREATIVE
              </motion.span>
              <motion.span 
                className="block bg-gradient-to-r from-pink-500 via-orange-500 to-yellow-400 bg-clip-text text-transparent"
                animate={{
                  backgroundPosition: ['100%', '0%', '100%'],
                }}
                transition={{ duration: 5, repeat: Infinity, ease: "linear" }}
                style={{ backgroundSize: '200% 200%' }}
              >
                DEVELOPER
              </motion.span>
            </h1>

            <motion.p 
              className="text-2xl md:text-3xl text-gray-300 max-w-3xl mx-auto mb-12 font-light"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.5, duration: 1 }}
            >
              Crafting <span className="text-cyan-400 font-semibold">immersive digital experiences</span> at the 
              intersection of <span className="text-purple-400 font-semibold">code</span> and <span className="text-pink-400 font-semibold">creativity</span>
            </motion.p>

            {/* CTA Buttons */}
            <motion.div 
              className="flex flex-wrap gap-6 justify-center"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.8, duration: 0.8 }}
            >
              <motion.button 
                className="group relative px-10 py-5 bg-gradient-to-r from-cyan-500 via-purple-500 to-pink-500 rounded-full font-bold text-lg overflow-hidden"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                <motion.div 
                  className="absolute inset-0 bg-gradient-to-r from-pink-500 via-purple-500 to-cyan-500"
                  initial={{ x: '100%' }}
                  whileHover={{ x: 0 }}
                  transition={{ duration: 0.3 }}
                />
                <span className="relative z-10">VIEW PROJECTS</span>
              </motion.button>
              
              <motion.button 
                className="px-10 py-5 border-2 border-white/20 rounded-full font-bold text-lg backdrop-blur-sm hover:bg-white/10 hover:border-white/40 transition-all"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                GET IN TOUCH
              </motion.button>
            </motion.div>
          </motion.div>

          {/* Scroll Indicator */}
          <motion.div
            className="absolute bottom-10 left-1/2 -translate-x-1/2"
            animate={{ y: [0, 10, 0] }}
            transition={{ duration: 2, repeat: Infinity }}
          >
            <div className="w-6 h-10 border-2 border-white/30 rounded-full flex items-start justify-center p-2">
              <motion.div 
                className="w-1.5 h-1.5 bg-white rounded-full"
                animate={{ y: [0, 20, 0] }}
                transition={{ duration: 2, repeat: Infinity }}
              />
            </div>
          </motion.div>
        </div>
      </section>

      {/* Projects Section */}
      <section className="relative py-32 px-8 z-10">
        <div className="max-w-7xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="mb-20"
          >
            <h2 className="text-6xl md:text-8xl font-black mb-6 bg-gradient-to-r from-white to-gray-500 bg-clip-text text-transparent">
              FEATURED WORK
            </h2>
            <p className="text-xl text-gray-400 max-w-2xl">
              A showcase of interactive experiences, cutting-edge web applications, 
              and experimental digital art.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {projects.map((project, index) => (
              <ProjectCard
                key={project.id}
                project={project}
                index={index}
                onHover={() => {
                  setActiveProject(project.id);
                  setCursorVariant('hover');
                }}
                onLeave={() => {
                  setActiveProject(null);
                  setCursorVariant('default');
                }}
              />
            ))}
          </div>
        </div>
      </section>

      {/* Skills Section */}
      <section className="relative py-32 px-8 z-10">
        <div className="max-w-7xl mx-auto">
          <motion.h2 
            className="text-6xl md:text-8xl font-black mb-20 text-center bg-gradient-to-r from-cyan-400 via-purple-500 to-pink-500 bg-clip-text text-transparent"
            initial={{ opacity: 0, scale: 0.8 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
          >
            TECH STACK
          </motion.h2>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {skills.map((skill, index) => (
              <SkillBar key={skill.name} skill={skill} index={index} />
            ))}
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section className="relative py-32 px-8 z-10">
        <div className="max-w-4xl mx-auto text-center">
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="relative"
          >
            <motion.div
              className="absolute inset-0 bg-gradient-to-r from-cyan-500/20 via-purple-500/20 to-pink-500/20 blur-3xl"
              animate={{
                scale: [1, 1.1, 1],
                rotate: [0, 120, 240, 360],
              }}
              transition={{ duration: 30, repeat: Infinity, ease: "linear" }}
            />
            
            <div className="relative bg-white/5 backdrop-blur-xl border border-white/10 rounded-3xl p-16">
              <h2 className="text-5xl md:text-7xl font-black mb-6">
                LET'S BUILD
                <br />
                <span className="bg-gradient-to-r from-cyan-400 via-purple-500 to-pink-500 bg-clip-text text-transparent">
                  SOMETHING AMAZING
                </span>
              </h2>
              <p className="text-xl text-gray-300 mb-10">
                Got a project in mind? Let's turn your vision into reality.
              </p>
              
              <motion.button
                className="px-12 py-6 bg-gradient-to-r from-cyan-500 via-purple-500 to-pink-500 rounded-full font-bold text-xl shadow-lg shadow-purple-500/50"
                whileHover={{ scale: 1.05, boxShadow: "0 20px 60px rgba(168,85,247,0.4)" }}
                whileTap={{ scale: 0.95 }}
              >
                START A CONVERSATION
              </motion.button>

              <div className="mt-12 flex gap-8 justify-center text-gray-400">
                <a href="#" className="hover:text-cyan-400 transition-colors text-lg">GitHub</a>
                <a href="#" className="hover:text-purple-400 transition-colors text-lg">LinkedIn</a>
                <a href="#" className="hover:text-pink-400 transition-colors text-lg">Twitter</a>
                <a href="#" className="hover:text-orange-400 transition-colors text-lg">Dribbble</a>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Footer */}
      <footer className="relative py-12 px-8 border-t border-white/10 z-10">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center gap-6">
          <p className="text-gray-400">© 2024 Creative Developer. All rights reserved.</p>
          <div className="flex gap-6">
            <a href="#" className="text-gray-400 hover:text-white transition-colors">Privacy</a>
            <a href="#" className="text-gray-400 hover:text-white transition-colors">Terms</a>
            <a href="#" className="text-gray-400 hover:text-white transition-colors">Contact</a>
          </div>
        </div>
      </footer>
    </div>
  );
};

// Geometric Shape Component
const GeometricShape = ({ type, color }) => {
  const shapes = [
    // Triangle
    <svg width="60" height="60" viewBox="0 0 100 100">
      <polygon points="50,10 90,90 10,90" fill={color} fillOpacity="0.2" stroke={color} strokeWidth="2" />
    </svg>,
    // Circle
    <svg width="60" height="60" viewBox="0 0 100 100">
      <circle cx="50" cy="50" r="40" fill={color} fillOpacity="0.2" stroke={color} strokeWidth="2" />
    </svg>,
    // Square
    <svg width="60" height="60" viewBox="0 0 100 100">
      <rect x="15" y="15" width="70" height="70" fill={color} fillOpacity="0.2" stroke={color} strokeWidth="2" />
    </svg>,
    // Pentagon
    <svg width="60" height="60" viewBox="0 0 100 100">
      <polygon points="50,10 90,40 75,85 25,85 10,40" fill={color} fillOpacity="0.2" stroke={color} strokeWidth="2" />
    </svg>,
    // Hexagon
    <svg width="60" height="60" viewBox="0 0 100 100">
      <polygon points="50,5 90,25 90,75 50,95 10,75 10,25" fill={color} fillOpacity="0.2" stroke={color} strokeWidth="2" />
    </svg>
  ];
  
  return shapes[type];
};

// Project Card Component
const ProjectCard = ({ project, index, onHover, onLeave }) => {
  return (
    <motion.div
      className="group relative aspect-[4/5] rounded-2xl overflow-hidden cursor-pointer"
      initial={{ opacity: 0, y: 50 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ delay: index * 0.1, duration: 0.8 }}
      onHoverStart={onHover}
      onHoverEnd={onLeave}
      whileHover={{ y: -10 }}
    >
      <div className={`absolute inset-0 bg-gradient-to-br ${project.gradient} opacity-80`} />
      
      {/* Pattern Overlay */}
      <div className="absolute inset-0 opacity-20">
        <svg width="100%" height="100%" xmlns="http://www.w3.org/2000/svg">
          <defs>
            <pattern id={`grid-${index}`} width="40" height="40" patternUnits="userSpaceOnUse">
              <circle cx="20" cy="20" r="1" fill="white" />
            </pattern>
          </defs>
          <rect width="100%" height="100%" fill={`url(#grid-${index})`} />
        </svg>
      </div>

      {/* Animated Shape */}
      <motion.div
        className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 text-9xl opacity-30 group-hover:opacity-50 transition-opacity duration-500"
        animate={{
          rotate: [0, 360],
        }}
        transition={{ duration: 30, repeat: Infinity, ease: "linear" }}
      >
        {project.image}
      </motion.div>

      {/* Content */}
      <div className="absolute inset-0 p-8 flex flex-col justify-end bg-gradient-to-t from-black/80 via-black/20 to-transparent">
        <motion.div
          initial={{ y: 20, opacity: 0 }}
          whileHover={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.3 }}
        >
          <p className="text-sm font-semibold text-white/80 mb-2">{project.tech}</p>
        </motion.div>
        
        <h3 className="text-3xl font-black mb-2">{project.title}</h3>
        
        <motion.p
          className="text-white/80 text-sm"
          initial={{ height: 0, opacity: 0 }}
          whileHover={{ height: 'auto', opacity: 1 }}
          transition={{ duration: 0.3 }}
        >
          {project.description}
        </motion.p>

        <motion.div
          className="mt-4 flex gap-2"
          initial={{ opacity: 0 }}
          whileHover={{ opacity: 1 }}
        >
          <span className="px-4 py-2 bg-white/20 backdrop-blur-sm rounded-full text-xs font-semibold">
            VIEW PROJECT
          </span>
          <span className="px-4 py-2 bg-white/20 backdrop-blur-sm rounded-full text-xs font-semibold">
            LIVE DEMO
          </span>
        </motion.div>
      </div>

      {/* Glow Effect */}
      <motion.div
        className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500"
        style={{
          background: `radial-gradient(circle at center, ${project.color}40, transparent 70%)`
        }}
      />
    </motion.div>
  );
};

// Skill Bar Component
const SkillBar = ({ skill, index }) => {
  return (
    <motion.div
      initial={{ opacity: 0, x: -50 }}
      whileInView={{ opacity: 1, x: 0 }}
      viewport={{ once: true }}
      transition={{ delay: index * 0.1, duration: 0.8 }}
      className="group"
    >
      <div className="flex justify-between mb-3">
        <span className="text-lg font-bold">{skill.name}</span>
        <span className="text-lg font-bold" style={{ color: skill.color }}>{skill.level}%</span>
      </div>
      
      <div className="h-3 bg-white/10 rounded-full overflow-hidden backdrop-blur-sm">
        <motion.div
          className="h-full rounded-full relative overflow-hidden"
          style={{ backgroundColor: skill.color }}
          initial={{ width: 0 }}
          whileInView={{ width: `${skill.level}%` }}
          viewport={{ once: true }}
          transition={{ delay: index * 0.1 + 0.3, duration: 1, ease: "easeOut" }}
        >
          <motion.div
            className="absolute inset-0 bg-gradient-to-r from-transparent via-white/30 to-transparent"
            animate={{ x: ['-100%', '200%'] }}
            transition={{ duration: 2, repeat: Infinity, ease: "linear" }}
          />
        </motion.div>
      </div>
    </motion.div>
  );
};

export default FrontendDesignerPortfolio;
