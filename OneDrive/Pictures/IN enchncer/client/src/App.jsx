import React, { useEffect, useState, useRef } from 'react';
import { motion, useScroll, useSpring } from 'framer-motion';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import {
  Code2, Sparkles, Terminal, ArrowUpRight, Github, Linkedin, Mail,
  Layers, Cpu, Globe, Award, ChevronRight, Briefcase, User
} from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

export default function App() {
  const [cursorPos, setCursorPos] = useState({ x: -100, y: -100 });
  const [isHovered, setIsHovered] = useState(false);
  const heroRef = useRef(null);
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 100,
    damping: 30,
    restDelta: 0.001
  });

  useEffect(() => {
    const handleMouseMove = (e) => {
      setCursorPos({ x: e.clientX, y: e.clientY });
    };
    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, []);

  return (
    <div className="relative min-h-screen bg-zinc-950 text-zinc-100 overflow-x-hidden font-sans">
      {/* Scroll Progress Bar */}
      <motion.div
        className="fixed top-0 left-0 right-0 h-1 bg-gradient-to-r from-indigo-500 via-purple-500 to-pink-500 z-50 origin-left"
        style={{ scaleX }}
      />

      {/* Custom Cursor */}
      <motion.div
        className="fixed top-0 left-0 w-8 h-8 rounded-full border border-indigo-400 pointer-events-none z-50 hidden md:block"
        animate={{
          x: cursorPos.x - 16,
          y: cursorPos.y - 16,
          scale: isHovered ? 1.8 : 1,
          backgroundColor: isHovered ? 'rgba(99, 102, 241, 0.15)' : 'transparent',
        }}
        transition={{ type: 'spring', stiffness: 500, damping: 28 }}
      />

      {/* Navbar */}
      <nav className="fixed top-0 left-0 right-0 z-40 bg-zinc-950/80 backdrop-blur-md border-b border-zinc-800/50">
        <div className="max-w-7xl mx-auto px-6 h-20 flex items-center justify-between">
          <a href="#" className="text-xl font-bold tracking-tighter bg-gradient-to-r from-white via-zinc-200 to-indigo-400 bg-clip-text text-transparent">
            HARSH.DEV
          </a>
          <div className="hidden md:flex items-center gap-8 text-sm font-medium text-zinc-400">
            <a href="#about" className="hover:text-white transition-colors">About</a>
            <a href="#bento" className="hover:text-white transition-colors">Skills & Bento</a>
            <a href="#projects" className="hover:text-white transition-colors">Projects</a>
            <a href="#contact" className="hover:text-white transition-colors">Contact</a>
          </div>
          <a
            href="#contact"
            onMouseEnter={() => setIsHovered(true)}
            onMouseLeave={() => setIsHovered(false)}
            className="px-5 py-2.5 rounded-full bg-indigo-600 hover:bg-indigo-500 text-white text-sm font-medium transition-all shadow-lg shadow-indigo-600/25 flex items-center gap-2"
          >
            <span>Let's Talk</span>
            <ArrowUpRight className="w-4 h-4" />
          </a>
        </div>
      </nav>

      {/* Hero Section */}
      <section ref={heroRef} className="relative min-h-screen flex items-center justify-center pt-20 px-6">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_80%_80%_at_50%_-20%,rgba(120,119,198,0.15),rgba(255,255,255,0))]"></div>
        <div className="max-w-5xl mx-auto text-center relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-zinc-900 border border-zinc-800 mb-8 text-xs font-semibold tracking-wide text-indigo-400 uppercase"
          >
            <Sparkles className="w-3.5 h-3.5" />
            <span>Next-Gen Full Stack Developer & Designer</span>
          </motion.div>
          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="text-5xl md:text-8xl font-black tracking-tight mb-8 leading-[1.05]"
          >
            Crafting Digital <br />
            <span className="bg-gradient-to-r from-indigo-400 via-purple-400 to-pink-500 bg-clip-text text-transparent">
              Masterpieces.
            </span>
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="text-lg md:text-xl text-zinc-400 max-w-2xl mx-auto mb-12 font-normal"
          >
            Hi, I'm Harsh Kushwaha. I transform complex ideas into immersive web experiences with buttery-smooth animations and robust full-stack architecture.
          </motion.p>
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.6 }}
            className="flex flex-col sm:flex-row items-center justify-center gap-4"
          >
            <a
              href="#projects"
              onMouseEnter={() => setIsHovered(true)}
              onMouseLeave={() => setIsHovered(false)}
              className="w-full sm:w-auto px-8 py-4 rounded-xl bg-white text-zinc-950 font-semibold hover:bg-zinc-200 transition-all flex items-center justify-center gap-2"
            >
              <span>Explore Work</span>
              <ChevronRight className="w-4 h-4" />
            </a>
            <a
              href="#contact"
              onMouseEnter={() => setIsHovered(true)}
              onMouseLeave={() => setIsHovered(false)}
              className="w-full sm:w-auto px-8 py-4 rounded-xl bg-zinc-900 border border-zinc-800 text-white font-semibold hover:bg-zinc-800/80 transition-all flex items-center justify-center gap-2"
            >
              <span>Get in Touch</span>
              <Mail className="w-4 h-4" />
            </a>
          </motion.div>
        </div>
      </section>

      {/* Bento Grid Section */}
      <section id="bento" className="py-32 px-6 max-w-7xl mx-auto">
        <div className="mb-16">
          <h2 className="text-3xl md:text-5xl font-bold tracking-tight mb-4">Expertise & Bento Grid</h2>
          <p className="text-zinc-400 text-lg">A modular look at my technical stack and engineering approach.</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {/* Bento Item 1 */}
          <div className="md:col-span-2 bg-zinc-900/50 border border-zinc-800 rounded-3xl p-8 relative overflow-hidden flex flex-col justify-between group hover:border-indigo-500/50 transition-all">
            <div className="absolute top-0 right-0 w-96 h-96 bg-indigo-500/10 rounded-full blur-3xl group-hover:bg-indigo-500/20 transition-all"></div>
            <div>
              <div className="w-12 h-12 rounded-2xl bg-indigo-500/10 border border-indigo-500/20 flex items-center justify-center text-indigo-400 mb-6">
                <Code2 className="w-6 h-6" />
              </div>
              <h3 className="text-2xl font-bold mb-3">Frontend Architecture & Animation</h3>
              <p className="text-zinc-400 max-w-xl">
                Specialized in building high-performance web applications using React, Tailwind CSS, GSAP, and Framer Motion. Every interaction is tuned for fluid 60fps experiences.
              </p>
            </div>
            <div className="mt-12 flex flex-wrap gap-2">
              {['React', 'Tailwind CSS', 'GSAP', 'Framer Motion', 'Lenis', 'Vite'].map((tech) => (
                <span key={tech} className="px-3 py-1 rounded-lg bg-zinc-800/80 border border-zinc-700/50 text-xs font-medium text-zinc-300">
                  {tech}
                </span>
              ))}
            </div>
          </div>

          {/* Bento Item 2 */}
          <div className="bg-zinc-900/50 border border-zinc-800 rounded-3xl p-8 relative overflow-hidden flex flex-col justify-between group hover:border-purple-500/50 transition-all">
            <div>
              <div className="w-12 h-12 rounded-2xl bg-purple-500/10 border border-purple-500/20 flex items-center justify-center text-purple-400 mb-6">
                <Cpu className="w-6 h-6" />
              </div>
              <h3 className="text-2xl font-bold mb-3">Backend & APIs</h3>
              <p className="text-zinc-400 text-sm">
                Robust Node.js & Express backends coupled with secure database schemas and fast RESTful endpoints.
              </p>
            </div>
            <div className="mt-8 flex flex-wrap gap-2">
              {['Node.js', 'Express', 'MongoDB', 'REST APIs'].map((tech) => (
                <span key={tech} className="px-3 py-1 rounded-lg bg-zinc-800/80 border border-zinc-700/50 text-xs font-medium text-zinc-300">
                  {tech}
                </span>
              ))}
            </div>
          </div>

          {/* Bento Item 3 */}
          <div className="bg-zinc-900/50 border border-zinc-800 rounded-3xl p-8 relative overflow-hidden flex flex-col justify-between group hover:border-pink-500/50 transition-all">
            <div>
              <div className="w-12 h-12 rounded-2xl bg-pink-500/10 border border-pink-500/20 flex items-center justify-center text-pink-400 mb-6">
                <Globe className="w-6 h-6" />
              </div>
              <h3 className="text-2xl font-bold mb-3">Global Standards</h3>
              <p className="text-zinc-400 text-sm">
                Committed to clean code, responsive design principles, and optimal web performance scores.
              </p>
            </div>
          </div>

          {/* Bento Item 4 */}
          <div className="md:col-span-2 bg-zinc-900/50 border border-zinc-800 rounded-3xl p-8 relative overflow-hidden flex flex-col justify-between group hover:border-indigo-500/50 transition-all">
            <div className="absolute top-0 right-0 w-96 h-96 bg-purple-500/10 rounded-full blur-3xl group-hover:bg-purple-500/20 transition-all"></div>
            <div>
              <div className="w-12 h-12 rounded-2xl bg-indigo-500/10 border border-indigo-500/20 flex items-center justify-center text-indigo-400 mb-6">
                <Award className="w-6 h-6" />
              </div>
              <h3 className="text-2xl font-bold mb-3">Continuous Learning & Vision</h3>
              <p className="text-zinc-400 max-w-xl">
                Always exploring new web technologies and design paradigms to build state-of-the-art products that stand out in the digital landscape.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Projects Section */}
      <section id="projects" className="py-32 px-6 max-w-7xl mx-auto border-t border-zinc-800/50">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-16">
          <div>
            <h2 className="text-3xl md:text-5xl font-bold tracking-tight mb-4">Featured Projects</h2>
            <p className="text-zinc-400 text-lg">Selected works crafted with precision and passion.</p>
          </div>
          <a href="https://github.com/harsh-pro-max" target="_blank" rel="noreferrer" className="mt-6 md:mt-0 inline-flex items-center gap-2 text-indigo-400 hover:text-indigo-300 font-medium">
            <span>View GitHub Profile</span>
            <ArrowUpRight className="w-4 h-4" />
          </a>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {[
            {
              title: "High-End Portfolio Experience",
              description: "A modern React power-site featuring GSAP animations, Framer Motion, and Lenis smooth scrolling.",
              tags: ["React", "GSAP", "Tailwind CSS", "Lenis"],
              link: "#"
            },
            {
              title: "Computer Store E-Commerce",
              description: "Full-stack application with robust product management, secure authentication, and sleek dashboard UI.",
              tags: ["Node.js", "Express", "MongoDB", "JavaScript"],
              link: "#"
            }
          ].map((project, idx) => (
            <div key={idx} className="bg-zinc-900/40 border border-zinc-800 rounded-3xl p-8 hover:border-zinc-700 transition-all flex flex-col justify-between group">
              <div>
                <div className="flex items-center justify-between mb-6">
                  <div className="w-12 h-12 rounded-2xl bg-zinc-800 flex items-center justify-center text-indigo-400 group-hover:bg-indigo-600 group-hover:text-white transition-all">
                    <Briefcase className="w-6 h-6" />
                  </div>
                  <a href={project.link} className="w-10 h-10 rounded-full bg-zinc-800/80 flex items-center justify-center text-zinc-400 hover:text-white hover:bg-zinc-700 transition-all">
                    <ArrowUpRight className="w-4 h-4" />
                  </a>
                </div>
                <h3 className="text-2xl font-bold mb-3">{project.title}</h3>
                <p className="text-zinc-400 mb-6">{project.description}</p>
              </div>
              <div className="flex flex-wrap gap-2">
                {project.tags.map((tag) => (
                  <span key={tag} className="px-3 py-1 rounded-lg bg-zinc-800/50 border border-zinc-700/40 text-xs font-medium text-zinc-300">
                    {tag}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="py-32 px-6 max-w-4xl mx-auto text-center border-t border-zinc-800/50">
        <h2 className="text-4xl md:text-6xl font-black tracking-tight mb-6">Let's Build Something Amazing Together.</h2>
        <p className="text-zinc-400 text-lg mb-10 max-w-xl mx-auto">
          Have a project in mind or want to discuss opportunities? Reach out and let's connect.
        </p>
        <a
          href="mailto:contact@harsh.dev"
          onMouseEnter={() => setIsHovered(true)}
          onMouseLeave={() => setIsHovered(false)}
          className="inline-flex items-center gap-3 px-8 py-4 rounded-full bg-indigo-600 hover:bg-indigo-500 text-white font-semibold text-lg transition-all shadow-xl shadow-indigo-600/25"
        >
          <Mail className="w-5 h-5" />
          <span>Get In Touch</span>
        </a>

        <div className="mt-20 flex justify-center items-center gap-6 text-zinc-500">
          <a href="https://github.com/harsh-pro-max" target="_blank" rel="noreferrer" className="hover:text-white transition-colors">
            <Github className="w-6 h-6" />
          </a>
          <a href="https://linkedin.com" target="_blank" rel="noreferrer" className="hover:text-white transition-colors">
            <Linkedin className="w-6 h-6" />
          </a>
        </div>
        <p className="mt-12 text-xs text-zinc-600">
          © {new Date().getFullYear()} Harsh Kushwaha. All rights reserved.
        </p>
      </section>
    </div>
  );
}
