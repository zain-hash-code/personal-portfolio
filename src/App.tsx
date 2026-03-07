import { useEffect, useRef, useState } from 'react';
import { motion, useScroll, useTransform, AnimatePresence } from 'motion/react';
import { 
  Github, 
  Linkedin, 
  Mail, 
  MapPin, 
  ExternalLink, 
  ChevronRight, 
  Code2, 
  Database, 
  Cloud, 
  Cpu, 
  Terminal,
  Award,
  Briefcase
} from 'lucide-react';

// --- Components ---

const CanvasBackground = () => {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let animationFrameId: number;
    let particles: Particle[] = [];

    class Particle {
      x: number;
      y: number;
      size: number;
      speedX: number;
      speedY: number;
      color: string;

      constructor(width: number, height: number) {
        this.x = Math.random() * width;
        this.y = Math.random() * height;
        this.size = Math.random() * 1.5 + 0.5;
        this.speedX = (Math.random() - 0.5) * 0.5;
        this.speedY = (Math.random() - 0.5) * 0.5;
        this.color = 'rgba(0, 255, 255, 0.15)';
      }

      update(width: number, height: number) {
        this.x += this.speedX;
        this.y += this.speedY;

        if (this.x > width) this.x = 0;
        if (this.x < 0) this.x = width;
        if (this.y > height) this.y = 0;
        if (this.y < 0) this.y = height;
      }

      draw(ctx: CanvasRenderingContext2D) {
        ctx.fillStyle = this.color;
        ctx.beginPath();
        ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
        ctx.fill();
      }
    }

    const init = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
      particles = [];
      for (let i = 0; i < 100; i++) {
        particles.push(new Particle(canvas.width, canvas.height));
      }
    };

    const animate = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      particles.forEach(p => {
        p.update(canvas.width, canvas.height);
        p.draw(ctx);
      });

      // Draw lines between close particles
      for (let i = 0; i < particles.length; i++) {
        for (let j = i; j < particles.length; j++) {
          const dx = particles[i].x - particles[j].x;
          const dy = particles[i].y - particles[j].y;
          const distance = Math.sqrt(dx * dx + dy * dy);

          if (distance < 150) {
            ctx.strokeStyle = `rgba(0, 255, 255, ${0.1 * (1 - distance / 150)})`;
            ctx.lineWidth = 0.5;
            ctx.beginPath();
            ctx.moveTo(particles[i].x, particles[i].y);
            ctx.lineTo(particles[j].x, particles[j].y);
            ctx.stroke();
          }
        }
      }

      animationFrameId = requestAnimationFrame(animate);
    };

    init();
    animate();

    const handleResize = () => init();
    window.addEventListener('resize', handleResize);

    return () => {
      cancelAnimationFrame(animationFrameId);
      window.removeEventListener('resize', handleResize);
    };
  }, []);

  return <canvas ref={canvasRef} className="fixed inset-0 pointer-events-none z-0" />;
};

const Navbar = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [clickCount, setClickCount] = useState(0);
  const [showEasterEgg, setShowEasterEgg] = useState(false);

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 50);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleLogoClick = () => {
    setClickCount(prev => prev + 1);
    if (clickCount + 1 === 3) {
      setShowEasterEgg(true);
      setClickCount(0);
      setTimeout(() => setShowEasterEgg(false), 5000);
    }
    // Reset click count after 1 second of inactivity
    setTimeout(() => setClickCount(0), 1000);
  };

  const navItems = ['About', 'Skills', 'Experience', 'Education', 'Contact'];

  return (
    <>
      <AnimatePresence>
        {showEasterEgg && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[200] bg-black/90 flex items-center justify-center font-mono p-6"
          >
            <div className="max-w-xl w-full">
              <div className="flex items-center gap-2 mb-4 text-accent">
                <Terminal size={20} />
                <span className="text-sm font-bold tracking-widest uppercase">System Override Initiated</span>
              </div>
              <div className="space-y-2 text-xs md:text-sm">
                <p className="text-green-500">{" >> "} Initializing kernel bypass...</p>
                <p className="text-green-500">{" >> "} Accessing encrypted repositories...</p>
                <p className="text-accent">{" >> "} [SUCCESS] Zain's secret protocols unlocked.</p>
                <p className="text-slate-400">{" >> "} "The best way to predict the future is to invent it."</p>
                <p className="text-slate-400">{" >> "} Shipping scalable systems since 2023...</p>
                <motion.div 
                  animate={{ opacity: [0, 1, 0] }}
                  transition={{ repeat: Infinity, duration: 0.8 }}
                  className="w-2 h-4 bg-accent inline-block"
                />
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <motion.nav
        initial={{ y: -100 }}
        animate={{ y: 0 }}
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
          isScrolled ? 'py-4 glass border-b border-white/10' : 'py-8'
        }`}
      >
        <div className="max-w-7xl mx-auto px-6 flex justify-between items-center">
          <motion.div 
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={handleLogoClick}
            className="text-white font-display font-bold text-xl tracking-tighter cursor-pointer select-none"
          >
            ZAIN<span className="text-accent">.</span>UA
          </motion.div>
        <div className="hidden md:flex gap-8">
          {navItems.map((item) => (
            <a
              key={item}
              href={`#${item.toLowerCase()}`}
              className="text-sm font-medium text-slate-400 hover:text-accent transition-colors uppercase tracking-widest"
            >
              {item}
            </a>
          ))}
        </div>
        <motion.a
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          href="mailto:mzainrajput6868@gmail.com"
          className="px-5 py-2 rounded-full border border-accent/50 text-accent text-xs font-bold uppercase tracking-widest hover:bg-accent hover:text-bg transition-all duration-300"
        >
          Hire Me
        </motion.a>
      </div>
    </motion.nav>
    </>
  );
};

const Typewriter = ({ text }: { text: string }) => {
  const [displayText, setDisplayText] = useState('');
  const [index, setIndex] = useState(0);

  useEffect(() => {
    if (index < text.length) {
      const timeout = setTimeout(() => {
        setDisplayText((prev) => prev + text[index]);
        setIndex((prev) => prev + 1);
      }, 100);
      return () => clearTimeout(timeout);
    }
  }, [index, text]);

  return (
    <span className="relative">
      {displayText}
      <motion.span
        animate={{ opacity: [0, 1, 0] }}
        transition={{ repeat: Infinity, duration: 0.8 }}
        className="inline-block w-[2px] h-[1em] bg-accent ml-1 align-middle"
      />
    </span>
  );
};

const Hero = () => {
  const { scrollY } = useScroll();
  const y1 = useTransform(scrollY, [0, 500], [0, 200]);
  const opacity = useTransform(scrollY, [0, 300], [1, 0]);
  
  // Parallax for background elements
  const bgY1 = useTransform(scrollY, [0, 500], [0, -100]);
  const bgY2 = useTransform(scrollY, [0, 500], [0, -150]);
  const bgRotate = useTransform(scrollY, [0, 500], [0, 45]);

  return (
    <section id="about" className="relative h-screen flex items-center justify-center overflow-hidden px-6">
      {/* Parallax Background Elements */}
      <motion.div 
        style={{ y: bgY1 }}
        className="absolute top-1/4 -left-20 w-96 h-96 bg-accent/5 rounded-full blur-[120px] pointer-events-none"
      />
      <motion.div 
        style={{ y: bgY2, rotate: bgRotate }}
        className="absolute bottom-1/4 -right-20 w-64 h-64 border border-accent/10 rounded-3xl blur-[2px] pointer-events-none"
      />
      
      {/* Additional floating parallax elements */}
      <motion.div 
        style={{ y: useTransform(scrollY, [0, 500], [0, -300]) }}
        className="absolute top-1/3 right-1/4 w-4 h-4 bg-accent/20 rounded-full blur-[1px] pointer-events-none"
      />
      <motion.div 
        style={{ y: useTransform(scrollY, [0, 500], [0, -200]) }}
        className="absolute bottom-1/3 left-1/4 w-2 h-2 bg-accent/40 rounded-full blur-[1px] pointer-events-none"
      />

      <motion.div style={{ y: y1, opacity }} className="relative z-10 text-center">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="inline-block mb-6 px-4 py-1 rounded-full border border-accent/20 bg-accent/5 text-accent text-[10px] uppercase tracking-[0.3em] font-bold"
        >
          Available for new opportunities
        </motion.div>
        
        <motion.h1
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1, ease: "easeOut" }}
          className="text-6xl md:text-8xl lg:text-9xl font-black mb-6 tracking-tighter leading-none"
        >
          ZAIN UL <br />
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-accent to-blue-400">ABIDEEN</span>
        </motion.h1>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1, duration: 1 }}
          className="text-lg md:text-2xl text-slate-400 font-medium max-w-2xl mx-auto mb-10"
        >
          <Typewriter text="Software Engineer @ Arithmiks | Backend & Cloud Specialist" />
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.5, duration: 0.8 }}
          className="flex flex-wrap justify-center gap-6"
        >
          <div className="flex items-center gap-2 text-slate-500 text-sm">
            <MapPin size={16} className="text-accent" />
            Dubai, UAE
          </div>
          <div className="flex items-center gap-2 text-slate-500 text-sm">
            <Mail size={16} className="text-accent" />
            mzainrajput6868@gmail.com
          </div>
        </motion.div>
      </motion.div>

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 2, duration: 1 }}
        className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2"
      >
        <span className="text-[10px] uppercase tracking-widest text-slate-500 font-bold">Scroll to explore</span>
        <motion.div
          animate={{ y: [0, 10, 0] }}
          transition={{ repeat: Infinity, duration: 2 }}
          className="w-px h-12 bg-gradient-to-b from-accent to-transparent"
        />
      </motion.div>
    </section>
  );
};

const SkillsMarquee = () => {
  const skills = [
    { name: 'Python', icon: <Terminal size={20} /> },
    { name: 'Django', icon: <Code2 size={20} /> },
    { name: 'DRF', icon: <Cpu size={20} /> },
    { name: 'React', icon: <Code2 size={20} /> },
    { name: 'Docker', icon: <Database size={20} /> },
    { name: 'AWS', icon: <Cloud size={20} /> },
    { name: 'PostgreSQL', icon: <Database size={20} /> },
    { name: 'CI/CD', icon: <Terminal size={20} /> },
    { name: 'DevOps', icon: <Cloud size={20} /> },
  ];

  return (
    <section id="skills" className="py-20 bg-white/5 border-y border-white/10 overflow-hidden">
      <div className="flex whitespace-nowrap animate-marquee">
        {[...Array(4)].map((_, i) => (
          <div key={i} className="flex gap-12 px-6">
            {skills.map((skill) => (
              <div
                key={skill.name}
                className="flex items-center gap-4 group cursor-default"
              >
                <div className="w-12 h-12 rounded-xl bg-white/5 flex items-center justify-center text-slate-400 group-hover:text-accent group-hover:bg-accent/10 group-hover:shadow-[0_0_20px_rgba(0,255,255,0.2)] group-hover:border group-hover:border-accent/30 group-hover:animate-pulse-glow transition-all duration-300">
                  {skill.icon}
                </div>
                <span className="text-2xl font-display font-bold text-slate-500 group-hover:text-white group-hover:text-glow group-hover:animate-pulse-glow transition-colors">
                  {skill.name}
                </span>
              </div>
            ))}
          </div>
        ))}
      </div>
    </section>
  );
};

const Experience = () => {
  const experiences = [
    {
      role: 'Software Engineer',
      company: 'Arithmiks',
      period: 'Jan 2026 – Present',
      location: 'Lahore',
      description: 'Leading backend development for scalable web systems.',
      details: [
        'Architecting scalable applications with Python/Django',
        'Designing high-performance REST APIs',
        'Database design and query optimization',
        'Managing DevOps pipelines and production deployments'
      ]
    },
    {
      role: 'Associate Software Engineer',
      company: 'Arithmiks',
      period: 'Jan 2024 – Jan 2026',
      location: 'Lahore',
      details: [
        'Built scalable apps with Python/Django',
        'Implemented REST APIs and database optimizations',
        'Streamlined DevOps pipelines for production deployments'
      ]
    },
    {
      role: 'Back End Developer',
      company: 'Qbatch',
      period: 'Jan 2023 – Dec 2023',
      location: 'Pakistan',
      details: [
        'Automated price listings for Amazon & Walmart using Django + React',
        'Optimized data scraping and synchronization workflows'
      ]
    }
  ];

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2
      }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { 
      opacity: 1, 
      y: 0,
      transition: { duration: 0.6, ease: "easeOut" }
    }
  };

  return (
    <section id="experience" className="py-32 px-6 max-w-5xl mx-auto">
      <motion.div 
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: "-100px" }}
        variants={containerVariants}
      >
        <motion.div variants={itemVariants} className="mb-20">
          <h2 className="text-4xl md:text-6xl font-black mb-4 tracking-tighter">EXPERIENCE</h2>
          <motion.div 
            initial={{ width: 0 }}
            whileInView={{ width: 80 }}
            transition={{ duration: 0.8, delay: 0.5 }}
            className="h-1 bg-accent" 
          />
        </motion.div>

        <div className="space-y-12">
          {experiences.map((exp, idx) => (
            <motion.div
              key={idx}
              variants={itemVariants}
              className="relative pl-8 border-l border-white/10 group"
            >
              <div className="absolute left-[-5px] top-0 w-[9px] h-[9px] rounded-full bg-slate-700 group-hover:bg-accent transition-colors" />
              
              <div className="flex flex-col md:flex-row md:justify-between md:items-start mb-4">
                <div>
                  <h3 className="text-2xl font-bold text-white group-hover:text-accent transition-colors">{exp.role}</h3>
                  <div className="flex items-center gap-2 text-slate-400 font-medium mt-1">
                    <Briefcase size={14} />
                    {exp.company}
                    <span className="text-slate-600">•</span>
                    <span className="text-slate-500">{exp.location}</span>
                  </div>
                </div>
                <div className="mt-2 md:mt-0 px-3 py-1 rounded-full bg-white/5 text-slate-400 text-xs font-bold uppercase tracking-widest border border-white/10">
                  {exp.period}
                </div>
              </div>

              <ul className="space-y-3">
                {exp.details.map((detail, i) => (
                  <li key={i} className="flex items-start gap-3 text-slate-400 text-sm leading-relaxed">
                    <ChevronRight size={16} className="text-accent mt-0.5 shrink-0" />
                    {detail}
                  </li>
                ))}
              </ul>
            </motion.div>
          ))}
        </div>
      </motion.div>
    </section>
  );
};

const EducationAndCerts = () => {
  const certs = [
    { name: 'Django Web Framework', issuer: 'Meta/Coursera' },
    { name: 'Supervised Machine Learning', issuer: 'DeepLearning.AI' }
  ];

  return (
    <section id="education" className="py-32 px-6 bg-white/[0.02]">
      <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-20">
        <div>
          <h2 className="text-4xl md:text-6xl font-black mb-12 tracking-tighter">EDUCATION</h2>
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="glass p-8 rounded-3xl relative overflow-hidden group"
          >
            <div className="absolute top-0 right-0 p-6 opacity-10 group-hover:opacity-20 transition-opacity">
              <Award size={120} />
            </div>
            <h3 className="text-2xl font-bold text-white mb-2">BS Computer Science</h3>
            <p className="text-accent font-bold mb-6">NUCES (FAST-NU) • 2020 – 2024</p>
            <div className="flex items-center gap-3 p-4 rounded-2xl bg-accent/10 border border-accent/20">
              <div className="w-10 h-10 rounded-full bg-accent flex items-center justify-center text-bg">
                <Award size={20} />
              </div>
              <div>
                <p className="text-white font-bold text-sm">Dean's List of Honors</p>
                <p className="text-accent/70 text-xs font-medium">Spring 2024</p>
              </div>
            </div>
          </motion.div>
        </div>

        <div>
          <h2 className="text-4xl md:text-6xl font-black mb-12 tracking-tighter">CERTIFICATIONS</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            {certs.map((cert, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.1 }}
                whileHover={{ y: -5 }}
                className="glass p-6 rounded-2xl border-l-4 border-l-accent"
              >
                <Award className="text-accent mb-4" size={24} />
                <h4 className="text-lg font-bold text-white mb-1">{cert.name}</h4>
                <p className="text-slate-500 text-xs uppercase tracking-widest font-bold">{cert.issuer}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

const Footer = () => {
  return (
    <footer id="contact" className="py-20 px-6 border-t border-white/10">
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center gap-10">
        <div className="text-center md:text-left">
          <h2 className="text-3xl font-display font-bold text-white mb-2 tracking-tighter">
            LET'S BUILD SOMETHING <span className="text-accent">SCALABLE</span>.
          </h2>
          <p className="text-slate-500 text-sm font-medium">Dubai, UAE • Remote Worldwide</p>
        </div>

        <div className="flex gap-4">
          {[
            { icon: <Linkedin size={20} />, href: 'https://linkedin.com/in/zainulabiedeen', label: 'LinkedIn' },
            { icon: <Github size={20} />, href: 'https://github.com', label: 'GitHub' },
            { icon: <Mail size={20} />, href: 'mailto:mzainrajput6868@gmail.com', label: 'Email' }
          ].map((social, i) => (
            <motion.a
              key={i}
              href={social.href}
              target="_blank"
              rel="noopener noreferrer"
              whileHover={{ y: -5, scale: 1.1 }}
              className="w-12 h-12 rounded-full glass flex items-center justify-center text-slate-400 hover:text-accent hover:border-accent/50 hover:shadow-[0_0_20px_rgba(0,255,255,0.3)] hover:animate-pulse-glow transition-all duration-300"
              aria-label={social.label}
            >
              {social.icon}
            </motion.a>
          ))}
        </div>
      </div>
      
      <div className="max-w-7xl mx-auto mt-20 pt-10 border-t border-white/5 flex flex-col md:flex-row justify-between items-center gap-4 text-[10px] uppercase tracking-[0.2em] font-bold text-slate-600">
        <p>© 2026 ZAIN UL ABIDEEN. ALL RIGHTS RESERVED.</p>
        <p>DESIGNED & DEVELOPED WITH PRECISION</p>
      </div>
    </footer>
  );
};

// --- Main App ---

export default function App() {
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => setIsLoading(false), 2000);
    return () => clearTimeout(timer);
  }, []);

  return (
    <div className="relative min-h-screen selection:bg-accent/30 selection:text-accent overflow-x-hidden">
      <AnimatePresence>
        {isLoading && (
          <motion.div
            key="loader"
            initial={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[100] bg-bg flex items-center justify-center"
          >
            <div className="relative">
              <motion.div
                animate={{ rotate: 360 }}
                transition={{ repeat: Infinity, duration: 2, ease: "linear" }}
                className="w-20 h-20 rounded-full border-2 border-white/5 border-t-accent"
              />
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: [0, 1, 0] }}
                transition={{ repeat: Infinity, duration: 1.5 }}
                className="absolute inset-0 flex items-center justify-center text-[10px] font-bold text-accent tracking-tighter"
              >
                LOADING
              </motion.div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <CanvasBackground />
      <Navbar />
      
      <main className="relative z-10">
        <Hero />
        <SkillsMarquee />
        <Experience />
        <EducationAndCerts />
      </main>

      <Footer />
    </div>
  );
}
