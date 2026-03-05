import { motion, useScroll, useTransform, AnimatePresence, useSpring } from "motion/react";
import { 
  Layout, 
  ShieldCheck, 
  Sparkles, 
  ArrowRight, 
  Instagram, 
  Twitter, 
  Facebook,
  Menu,
  X,
  ChevronRight,
  Zap,
  Quote,
  Plus,
  Minus,
  Globe,
  Cpu,
  Star,
  Mail,
  Phone,
  MapPin,
  Send,
  Image as ImageIcon,
  Sun,
  Moon,
  SunMedium,
  MessageSquare,
  Activity,
  Wind,
  Thermometer,
  Bot
} from "lucide-react";
import { useState, useRef, Suspense, useEffect, useMemo } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { OrbitControls, Float, MeshDistortMaterial, Sphere, MeshTransmissionMaterial, Stars } from "@react-three/drei";
import * as THREE from "three";
import { GoogleGenAI } from "@google/genai";

// AI Assistant Component
function AIAssistant() {
  const [isOpen, setIsOpen] = useState(false);
  const [input, setInput] = useState("");
  const [messages, setMessages] = useState<{ role: 'user' | 'ai', text: string }[]>([
    { role: 'ai', text: "Greetings. I am Solaris, your AI design visionary. How can I illuminate your space today?" }
  ]);
  const [isTyping, setIsTyping] = useState(false);
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages]);

  const handleSend = async () => {
    if (!input.trim()) return;
    
    const userMsg = input;
    setInput("");
    setMessages(prev => [...prev, { role: 'user', text: userMsg }]);
    setIsTyping(true);

    try {
      // Initialize Gemini lazily to avoid top-level process.env issues
      const apiKey = process.env.GEMINI_API_KEY;
      if (!apiKey) {
        throw new Error("API_KEY_MISSING");
      }
      const ai = new GoogleGenAI({ apiKey });
      const model = "gemini-3-flash-preview";
      const response = await ai.models.generateContent({
        model,
        contents: userMsg,
        config: {
          systemInstruction: "You are Solaris, a futuristic interior design AI for 'Sun Decor'. You are sophisticated, visionary, and poetic. You specialize in solar-inspired, minimalist, and high-tech luxury design. Keep responses concise and inspiring.",
        }
      });
      
      setMessages(prev => [...prev, { role: 'ai', text: response.text || "My vision is clouded for a moment. Please ask again." }]);
    } catch (error: any) {
      console.error("Gemini Error:", error);
      if (error.message === "API_KEY_MISSING") {
        setMessages(prev => [...prev, { role: 'ai', text: "The solar connection requires an API key. Please ensure GEMINI_API_KEY is set in your environment variables." }]);
      } else {
        setMessages(prev => [...prev, { role: 'ai', text: "Connection to the solar network interrupted. Please check your configuration." }]);
      }
    } finally {
      setIsTyping(false);
    }
  };

  return (
    <div className="fixed bottom-8 right-8 z-[100]">
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: 20, scale: 0.9 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 20, scale: 0.9 }}
            className="absolute bottom-20 right-0 w-[350px] h-[500px] glass rounded-[2rem] flex flex-col overflow-hidden border border-accent/20 shadow-2xl"
          >
            <div className="p-6 border-b border-text/5 bg-accent/10 flex items-center gap-3">
              <div className="w-8 h-8 bg-accent rounded-full flex items-center justify-center">
                <Bot className="w-4 h-4 text-white" />
              </div>
              <div>
                <div className="text-xs font-mono uppercase tracking-widest text-accent">Solaris AI</div>
                <div className="text-[10px] text-text/40">Visionary Assistant</div>
              </div>
            </div>
            
            <div ref={scrollRef} className="flex-1 overflow-y-auto p-6 space-y-4 scrollbar-hide">
              {messages.map((msg, i) => (
                <div key={i} className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}>
                  <div className={`max-w-[80%] p-4 rounded-2xl text-sm ${
                    msg.role === 'user' 
                      ? 'bg-accent text-white rounded-tr-none' 
                      : 'bg-text/5 border border-text/10 rounded-tl-none italic'
                  }`}>
                    {msg.text}
                  </div>
                </div>
              ))}
              {isTyping && (
                <div className="flex justify-start">
                  <div className="bg-text/5 p-4 rounded-2xl rounded-tl-none flex gap-1">
                    <span className="w-1 h-1 bg-accent rounded-full animate-bounce" />
                    <span className="w-1 h-1 bg-accent rounded-full animate-bounce [animation-delay:0.2s]" />
                    <span className="w-1 h-1 bg-accent rounded-full animate-bounce [animation-delay:0.4s]" />
                  </div>
                </div>
              )}
            </div>

            <div className="p-4 border-t border-text/5 bg-bg/50">
              <div className="relative">
                <input
                  type="text"
                  value={input}
                  onChange={(e) => setInput(e.target.value)}
                  onKeyPress={(e) => e.key === 'Enter' && handleSend()}
                  placeholder="Ask Solaris..."
                  className="w-full bg-text/5 border border-text/10 rounded-xl px-4 py-3 pr-12 text-sm focus:outline-none focus:border-accent/50 transition-all"
                />
                <button 
                  onClick={handleSend}
                  className="absolute right-2 top-1/2 -translate-y-1/2 p-2 text-accent hover:scale-110 transition-transform"
                >
                  <Send className="w-4 h-4" />
                </button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <motion.button
        whileHover={{ scale: 1.1 }}
        whileTap={{ scale: 0.9 }}
        onClick={() => setIsOpen(!isOpen)}
        className={`w-14 h-14 rounded-full flex items-center justify-center shadow-2xl transition-all duration-500 ${
          isOpen ? 'bg-text text-bg' : 'bg-accent text-white'
        }`}
      >
        {isOpen ? <X /> : <MessageSquare />}
      </motion.button>
    </div>
  );
}

// Refined 3D Component for the Hero - Sun Inspired
function SunObject({ isDark }: { isDark: boolean }) {
  const meshRef = useRef<THREE.Mesh>(null!);
  
  useFrame((state) => {
    const time = state.clock.getElapsedTime();
    const mouseX = state.mouse.x * 0.5;
    const mouseY = state.mouse.y * 0.5;
    
    meshRef.current.rotation.x = Math.sin(time / 4) / 2 + mouseY;
    meshRef.current.rotation.y = Math.cos(time / 4) / 2 + mouseX;
  });

  return (
    <Float speed={2} rotationIntensity={0.8} floatIntensity={1.5}>
      <Sphere args={[1.2, 128, 128]} ref={meshRef}>
        <MeshTransmissionMaterial
          backside
          samples={16}
          thickness={0.5}
          chromaticAberration={0.15}
          anisotropy={0.5}
          distortion={0.4}
          distortionScale={0.6}
          temporalDistortion={0.2}
          color={isDark ? "#F59E0B" : "#FCD34D"}
          attenuationDistance={0.5}
          attenuationColor="#ffffff"
        />
      </Sphere>
      {/* Sun Glow Effect */}
      <mesh scale={[1.4, 1.4, 1.4]}>
        <sphereGeometry args={[1, 32, 32]} />
        <meshBasicMaterial color="#F59E0B" transparent opacity={0.15} />
      </mesh>
    </Float>
  );
}

const containerVariants: any = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.15,
      delayChildren: 0.2
    }
  }
};

const itemVariants: any = {
  hidden: { opacity: 0, y: 30 },
  visible: { 
    opacity: 1, 
    y: 0,
    transition: { duration: 0.8, ease: "easeOut" }
  }
};

const features = [
  {
    icon: <Globe className="w-6 h-6" />,
    title: "Global Aesthetic",
    description: "We source inspiration from every corner of the globe, blending cultural heritage with futuristic vision."
  },
  {
    icon: <Cpu className="w-6 h-6" />,
    title: "Smart Integration",
    description: "Seamlessly embedding technology into your living space without compromising on elegance or comfort."
  },
  {
    icon: <Star className="w-6 h-6" />,
    title: "Artisanal Future",
    description: "Where traditional craftsmanship meets advanced computational design for truly unique pieces."
  }
];

const processSteps = [
  {
    num: "I",
    title: "Visionary Discovery",
    desc: "We explore the depths of your imagination to uncover the future of your personal environment."
  },
  {
    num: "II",
    title: "Digital Curation",
    desc: "Using advanced 3D modeling, we curate a digital twin of your space before a single piece is moved."
  },
  {
    num: "III",
    title: "Physical Realization",
    desc: "Our master artisans bring the digital vision to life with precision and soul."
  }
];

const testimonials = [
  {
    name: "Elena Vance",
    role: "Tech Executive",
    text: "The integration of light and form in my new home is nothing short of breathtaking. It feels like living in a work of art from the future."
  },
  {
    name: "Julian Rossi",
    role: "Creative Director",
    text: "Decor doesn't just design rooms; they design experiences. Their ability to balance high-tech with high-touch is unparalleled."
  }
];

const faqs = [
  {
    q: "How do you handle smart home integration?",
    a: "We work with leading automation experts to ensure all technology is invisible yet perfectly functional within your design."
  },
  {
    q: "What is your approach to sustainability?",
    a: "We prioritize circular materials and low-impact production methods, ensuring the future of design is as green as it is beautiful."
  }
];

const galleryImages = [
  {
    url: "https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&q=80&w=800",
    title: "Luminous Lounge",
    size: "large"
  },
  {
    url: "https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?auto=format&fit=crop&q=80&w=800",
    title: "Ethereal Bedroom",
    size: "small"
  },
  {
    url: "https://images.unsplash.com/photo-1600566752355-35792bedcfea?auto=format&fit=crop&q=80&w=800",
    title: "Minimalist Study",
    size: "small"
  },
  {
    url: "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&q=80&w=800",
    title: "Future Kitchen",
    size: "medium"
  },
  {
    url: "https://images.unsplash.com/photo-1600121848594-d8644e57abab?auto=format&fit=crop&q=80&w=800",
    title: "Atmospheric Bath",
    size: "medium"
  }
];

export default function App() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [openFaq, setOpenFaq] = useState<number | null>(null);
  const [isDark, setIsDark] = useState(true);
  const { scrollYProgress } = useScroll();
  const scaleX = useTransform(scrollYProgress, [0, 1], [0, 1]);

  // Custom Cursor Component
  function CustomCursor() {
    const springX = useSpring(0, { stiffness: 500, damping: 28 });
    const springY = useSpring(0, { stiffness: 500, damping: 28 });
    const [isHovering, setIsHovering] = useState(false);

    useEffect(() => {
      const handleMouseMove = (e: MouseEvent) => {
        springX.set(e.clientX);
        springY.set(e.clientY);
      };
      
      const handleMouseOver = (e: MouseEvent) => {
        const target = e.target as HTMLElement;
        if (target.closest('button, a, .interactive')) {
          setIsHovering(true);
        } else {
          setIsHovering(false);
        }
      };

      window.addEventListener('mousemove', handleMouseMove);
      window.addEventListener('mouseover', handleMouseOver);
      return () => {
        window.removeEventListener('mousemove', handleMouseMove);
        window.removeEventListener('mouseover', handleMouseOver);
      };
    }, [springX, springY]);

    return (
      <motion.div
        className="fixed top-0 left-0 w-8 h-8 border border-accent rounded-full pointer-events-none z-[9999] hidden md:block mix-blend-difference"
        style={{
          x: springX,
          y: springY,
          translateX: '-50%',
          translateY: '-50%',
          scale: isHovering ? 2.5 : 1,
          backgroundColor: isHovering ? 'rgba(245, 158, 11, 0.2)' : 'transparent',
        }}
      />
    );
  }

  useEffect(() => {
    if (isDark) {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  }, [isDark]);

  return (
    <div className="min-h-screen bg-bg text-text font-sans selection:bg-accent/30 selection:text-text bg-mesh">
      <CustomCursor />
      <AIAssistant />
      
      {/* Progress Bar */}
      <motion.div 
        className="fixed top-0 left-0 right-0 h-[2px] bg-gradient-to-r from-accent via-secondary to-accent z-[100] origin-left"
        style={{ scaleX }}
      />

      {/* Navigation */}
      <nav className="fixed w-full z-50 bg-bg/40 backdrop-blur-2xl border-b border-text/5">
        <div className="max-w-7xl mx-auto px-6 h-24 flex items-center justify-between">
          <motion.div 
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="flex items-center gap-3 group cursor-pointer"
          >
            <div className="w-10 h-10 bg-gradient-to-br from-accent to-secondary rounded-full flex items-center justify-center glow transition-transform group-hover:rotate-12">
              <SunMedium className="w-5 h-5 text-white" />
            </div>
            <span className="text-2xl font-serif font-light tracking-[0.2em] uppercase">SUN DECOR</span>
          </motion.div>

          {/* Desktop Nav */}
          <div className="hidden md:flex items-center gap-12 text-[10px] font-mono uppercase tracking-[0.3em] text-text/60">
            {['collections', 'gallery', 'process', 'studio', 'contact'].map((item) => (
              <motion.a 
                key={item}
                href={`#${item}`} 
                whileHover={{ y: -2, color: 'var(--accent)' }}
                className="transition-colors hover:tracking-[0.4em] duration-300"
              >
                {item}
              </motion.a>
            ))}
            
            <motion.button 
              whileHover={{ scale: 1.1, rotate: 15 }}
              whileTap={{ scale: 0.9 }}
              onClick={() => setIsDark(!isDark)}
              className="p-3 rounded-full bg-text/5 border border-text/10 hover:bg-text/10 transition-all duration-300"
            >
              {isDark ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
            </motion.button>

            <motion.button 
              whileHover={{ scale: 1.05, backgroundColor: 'var(--accent)', color: '#fff' }}
              whileTap={{ scale: 0.95 }}
              className="px-8 py-3 rounded-full bg-text/5 border border-text/10 transition-all duration-500 font-bold uppercase tracking-widest text-[9px]"
            >
              Consultation
            </motion.button>
          </div>

          {/* Mobile Menu Toggle */}
          <button 
            className="md:hidden p-2 text-white/60"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
          >
            {isMenuOpen ? <X /> : <Menu />}
          </button>
        </div>

        {/* Mobile Nav */}
        {isMenuOpen && (
          <motion.div 
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            className="md:hidden fixed inset-0 top-24 bg-bg/95 backdrop-blur-3xl z-40 px-6 py-12 flex flex-col gap-10 overflow-y-auto"
          >
            <div className="flex justify-between items-center">
              <span className="text-xs font-mono uppercase tracking-widest opacity-40">Menu</span>
              <button 
                onClick={() => setIsDark(!isDark)}
                className="p-4 rounded-2xl bg-text/5 border border-text/10"
              >
                {isDark ? <Sun className="w-5 h-5" /> : <Moon className="w-5 h-5" />}
              </button>
            </div>
            <a href="#collections" className="text-5xl font-serif font-light italic" onClick={() => setIsMenuOpen(false)}>Collections</a>
            <a href="#gallery" className="text-5xl font-serif font-light italic" onClick={() => setIsMenuOpen(false)}>Gallery</a>
            <a href="#process" className="text-5xl font-serif font-light italic" onClick={() => setIsMenuOpen(false)}>Process</a>
            <a href="#studio" className="text-5xl font-serif font-light italic" onClick={() => setIsMenuOpen(false)}>Studio</a>
            <a href="#contact" className="text-5xl font-serif font-light italic" onClick={() => setIsMenuOpen(false)}>Contact</a>
            <button className="mt-auto bg-gradient-to-r from-accent to-secondary text-white py-6 rounded-2xl font-bold text-xl uppercase tracking-widest">
              Get Started
            </button>
          </motion.div>
        )}
      </nav>

      {/* Hero Section */}
      <section className="relative min-h-screen flex items-center pt-24 overflow-hidden">
        <div className="max-w-7xl mx-auto px-6 grid lg:grid-cols-2 gap-16 items-center w-full">
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, ease: "easeOut" } as any}
            className="z-10"
          >
            <div className="inline-flex items-center gap-3 px-4 py-2 rounded-full bg-text/5 border border-text/10 text-accent font-mono text-[10px] uppercase tracking-[0.2em] mb-10">
              <span className="w-1.5 h-1.5 bg-accent rounded-full animate-pulse" />
              Illuminating Your World
            </div>
            <h1 className="text-7xl md:text-9xl font-serif font-light leading-[1] mb-10">
              Solar <br />
              <span className="italic text-gradient">Elegance.</span>
            </h1>
            <p className="text-xl text-text/50 font-light leading-relaxed mb-12 max-w-lg">
              Harnessing the warmth and brilliance of the sun to create atmospheric environments that inspire and rejuvenate.
            </p>
            <div className="flex flex-col sm:flex-row gap-8">
              <motion.button 
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="relative group overflow-hidden bg-text text-bg px-12 py-5 rounded-full font-bold text-sm uppercase tracking-widest transition-all duration-500 hover:pr-16"
              >
                <span className="relative z-10">Explore Studio</span>
                <ArrowRight className="absolute right-6 top-1/2 -translate-y-1/2 w-5 h-5 opacity-0 group-hover:opacity-100 transition-all duration-500" />
              </motion.button>
              <motion.button 
                whileHover={{ scale: 1.05, backgroundColor: 'rgba(var(--text), 0.05)' }}
                whileTap={{ scale: 0.95 }}
                className="px-12 py-5 rounded-full border border-text/10 hover:bg-text/5 transition-all duration-500 font-bold text-sm uppercase tracking-widest"
              >
                Our Vision
              </motion.button>
            </div>
          </motion.div>

          <div className="relative h-[600px] lg:h-[800px] w-full">
            <Canvas camera={{ position: [0, 0, 5], fov: 45 }}>
              <ambientLight intensity={0.5} />
              <pointLight position={[10, 10, 10]} intensity={1} />
              <Suspense fallback={null}>
                <SunObject isDark={isDark} />
                <OrbitControls enableZoom={false} />
              </Suspense>
            </Canvas>
            
            {/* Floating Glass Cards */}
            <motion.div 
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.5 }}
              className="absolute top-1/4 right-0 glass p-6 rounded-2xl max-w-[200px] hidden md:block"
            >
              <div className="text-[10px] font-mono text-accent uppercase tracking-widest mb-2">Radiance</div>
              <div className="text-sm font-serif italic">"The sun is the ultimate architect of light."</div>
            </motion.div>
            
            <motion.div 
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.7 }}
              className="absolute bottom-1/4 left-0 glass p-6 rounded-2xl max-w-[200px] hidden md:block"
            >
              <div className="text-[10px] font-mono text-secondary uppercase tracking-widest mb-2">Warmth</div>
              <div className="text-sm font-serif italic">"Design should feel like a warm embrace."</div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-32 relative">
        <div className="max-w-7xl mx-auto px-6">
          <motion.div 
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-100px" }}
            className="grid md:grid-cols-3 gap-12"
          >
            {features.map((feature, idx) => (
              <motion.div 
                key={idx}
                variants={itemVariants}
                whileHover={{ y: -15, backgroundColor: 'rgba(var(--accent), 0.05)' }}
                className="glass p-10 rounded-[2.5rem] transition-all duration-500 group cursor-default"
              >
                <motion.div 
                  whileHover={{ rotate: 360 }}
                  transition={{ duration: 0.8, ease: "anticipate" }}
                  className="w-16 h-16 bg-gradient-to-br from-accent/20 to-secondary/20 rounded-2xl flex items-center justify-center mb-8 border border-text/10 group-hover:scale-110 transition-transform"
                >
                  <div className="text-accent">{feature.icon}</div>
                </motion.div>
                <h3 className="text-2xl font-serif italic mb-6">{feature.title}</h3>
                <p className="text-text/40 font-light leading-relaxed text-sm">
                  {feature.description}
                </p>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Atmospheric Dashboard Section */}
      <section className="py-32 relative overflow-hidden">
        <div className="max-w-7xl mx-auto px-6">
          <div className="flex flex-col md:flex-row items-center justify-between mb-20 gap-8">
            <div>
              <h2 className="text-5xl md:text-7xl font-serif font-light mb-4">Studio <span className="italic text-gradient">Metrics</span></h2>
              <p className="text-text/40 font-mono text-xs uppercase tracking-[0.4em]">Real-time Atmospheric Synchronization</p>
            </div>
            <div className="flex items-center gap-3 px-6 py-3 rounded-full bg-accent/10 border border-accent/20">
              <div className="w-2 h-2 bg-accent rounded-full animate-ping" />
              <span className="text-[10px] font-mono text-accent uppercase tracking-widest">Live Feed Active</span>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            {[
              { label: "Solar Intensity", value: "94.2%", icon: <SunMedium />, color: "text-accent" },
              { label: "Luminous Flux", value: "12.4k lm", icon: <Zap />, color: "text-secondary" },
              { label: "Studio Temp", value: "24.5°C", icon: <Thermometer />, color: "text-accent" },
              { label: "Air Purity", value: "99.9%", icon: <Wind />, color: "text-secondary" }
            ].map((stat, i) => (
              <motion.div
                key={i}
                whileHover={{ y: -10, scale: 1.02 }}
                className="glass p-8 rounded-[2rem] border border-text/5 flex flex-col items-center text-center group"
              >
                <div className={`w-12 h-12 rounded-xl bg-text/5 flex items-center justify-center mb-6 ${stat.color} group-hover:bg-accent group-hover:text-white transition-all duration-500`}>
                  {stat.icon}
                </div>
                <div className="text-[10px] font-mono uppercase tracking-widest text-text/30 mb-2">{stat.label}</div>
                <div className="text-3xl font-serif italic">{stat.value}</div>
                <div className="mt-6 w-full h-1 bg-text/5 rounded-full overflow-hidden">
                  <motion.div 
                    initial={{ width: 0 }}
                    whileInView={{ width: "70%" }}
                    transition={{ duration: 2, delay: i * 0.2 }}
                    className="h-full bg-gradient-to-r from-accent to-secondary"
                  />
                </div>
              </motion.div>
            ))}
          </div>

          <div className="mt-12 glass p-12 rounded-[3rem] border border-text/5 relative overflow-hidden">
            <div className="absolute top-0 right-0 p-8 opacity-10">
              <Activity className="w-32 h-32" />
            </div>
            <div className="grid lg:grid-cols-3 gap-12 items-center">
              <div className="lg:col-span-2">
                <h3 className="text-3xl font-serif italic mb-6">Atmospheric Harmony</h3>
                <p className="text-text/40 font-light leading-relaxed mb-8">
                  Our studio environment is continuously optimized by Solaris AI to ensure the perfect balance of natural light, temperature, and air quality. This data is used to calibrate our solar-inspired algorithms for your future home.
                </p>
                <div className="flex flex-wrap gap-4">
                  {['Oxygen Level: Optimal', 'UV Index: 2.1', 'Humidity: 45%', 'CO2: 400ppm'].map((tag, i) => (
                    <span key={i} className="px-4 py-2 rounded-full bg-text/5 border border-text/10 text-[9px] font-mono uppercase tracking-widest text-text/60">
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
              <div className="flex justify-center">
                <div className="relative w-48 h-48">
                  <svg className="w-full h-full -rotate-90" viewBox="0 0 100 100">
                    <circle cx="50" cy="50" r="45" fill="none" stroke="currentColor" strokeWidth="2" className="text-text/5" />
                    <motion.circle 
                      cx="50" cy="50" r="45" fill="none" stroke="var(--accent)" strokeWidth="2" 
                      strokeDasharray="283"
                      initial={{ strokeDashoffset: 283 }}
                      whileInView={{ strokeDashoffset: 70 }}
                      transition={{ duration: 2, ease: "easeOut" }}
                    />
                  </svg>
                  <div className="absolute inset-0 flex flex-col items-center justify-center">
                    <div className="text-4xl font-serif italic">75%</div>
                    <div className="text-[8px] font-mono uppercase tracking-widest text-text/40">Efficiency</div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Gallery Section */}
      <section id="gallery" className="py-32 relative overflow-hidden">
        <div className="max-w-7xl mx-auto px-6">
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-20 gap-8">
            <div className="max-w-2xl">
              <h2 className="text-5xl md:text-7xl font-serif font-light mb-8">Visual <span className="italic text-gradient">Chronicles</span></h2>
              <p className="text-white/40 text-lg font-light">
                A curated glimpse into the ethereal environments we've brought to life. Each frame tells a story of light, form, and future.
              </p>
            </div>
            <div className="flex items-center gap-4 text-[10px] font-mono uppercase tracking-[0.3em] text-accent">
              <ImageIcon className="w-4 h-4" />
              <span>Scroll to Explore</span>
            </div>
          </div>

          <motion.div 
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="grid grid-cols-1 md:grid-cols-4 gap-6 auto-rows-[300px]"
          >
            {galleryImages.map((img, idx) => (
              <motion.div
                key={idx}
                variants={itemVariants}
                whileHover={{ scale: 0.98 }}
                className={`relative group overflow-hidden rounded-[2rem] border border-text/10 cursor-pointer ${
                  img.size === 'large' ? 'md:col-span-2 md:row-span-2' : 
                  img.size === 'medium' ? 'md:col-span-2' : ''
                }`}
              >
                <img 
                  src={img.url} 
                  alt={img.title}
                  className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-1000 scale-110 group-hover:scale-100"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-bg/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-all duration-500 flex flex-col justify-end p-8">
                  <div className="text-[10px] font-mono text-accent uppercase tracking-widest mb-2">Project {idx + 1}</div>
                  <h4 className="text-2xl font-serif italic text-text">{img.title}</h4>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Process Section */}
      <section id="process" className="py-32 bg-text/5 backdrop-blur-3xl border-y border-text/5">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center max-w-3xl mx-auto mb-24">
            <h2 className="text-5xl md:text-7xl font-serif font-light mb-8">The <span className="italic text-gradient">Solar</span> Cycle</h2>
            <p className="text-text/40 text-lg font-light">
              From the first spark of dawn to the final glow of dusk, our process is guided by the natural rhythm of light.
            </p>
          </div>

          <motion.div 
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="grid md:grid-cols-3 gap-16"
          >
            {processSteps.map((step, idx) => (
              <motion.div 
                key={idx}
                variants={itemVariants}
                whileHover={{ scale: 1.05 }}
                className="relative text-center group cursor-default"
              >
                <motion.div 
                  initial={{ opacity: 0.05 }}
                  whileHover={{ opacity: 0.15, scale: 1.1 }}
                  className="text-8xl font-serif italic text-text absolute -top-12 left-1/2 -translate-x-1/2 select-none transition-all duration-500"
                >
                  {step.num}
                </motion.div>
                <h3 className="text-3xl font-serif italic mb-6 relative z-10 group-hover:text-accent transition-colors">{step.title}</h3>
                <p className="text-text/40 font-light leading-relaxed text-sm max-w-xs mx-auto">
                  {step.desc}
                </p>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Studio Section */}
      <section id="studio" className="py-48">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid lg:grid-cols-2 gap-32 items-center">
            <div className="relative group">
              <div className="absolute -inset-4 bg-gradient-to-r from-accent to-secondary rounded-[3rem] opacity-20 blur-2xl group-hover:opacity-40 transition-opacity duration-700" />
              <div className="relative rounded-[2.5rem] overflow-hidden border border-text/10">
                <img 
                  src="https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&q=80&w=1200" 
                  alt="Our Studio"
                  className="w-full grayscale hover:grayscale-0 transition-all duration-1000 scale-105 group-hover:scale-100"
                  referrerPolicy="no-referrer"
                />
              </div>
              <div className="absolute -bottom-12 -right-12 glass p-12 rounded-[2rem] hidden md:block">
                <div className="text-4xl font-serif italic">Studio <br /> <span className="text-gradient">Solaris</span></div>
              </div>
            </div>
            <div>
              <h2 className="text-5xl md:text-6xl font-serif font-light mb-12 leading-tight">Where <span className="italic">Light</span> <br /> Meets Life</h2>
              <div className="space-y-10 text-text/50 font-light text-lg">
                <p>
                  Our studio is a sun-drenched sanctuary for visionary design. We utilize solar-inspired algorithms and traditional techniques to create environments that breathe.
                </p>
                <p>
                  We believe that the future of luxury is radiant. Every project is a unique collaboration between our expertise and the natural world.
                </p>
                <div className="grid grid-cols-2 gap-12 pt-12 border-t border-text/10">
                  <div>
                    <div className="text-4xl font-serif italic text-text mb-2">500+</div>
                    <div className="text-[10px] font-mono uppercase tracking-[0.3em] text-accent">Environments</div>
                  </div>
                  <div>
                    <div className="text-4xl font-serif italic text-text mb-2">12</div>
                    <div className="text-[10px] font-mono uppercase tracking-[0.3em] text-secondary">Global Awards</div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-32 relative overflow-hidden">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-accent/5 rounded-full blur-[120px] -z-10" />
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid md:grid-cols-2 gap-12">
            {testimonials.map((t, idx) => (
              <motion.div 
                key={idx} 
                whileHover={{ y: -10 }}
                className="glass p-16 rounded-[3rem] relative"
              >
                <Quote className="w-12 h-12 text-accent/20 mb-10" />
                <p className="text-3xl font-serif italic mb-12 leading-tight text-text/90">
                  "{t.text}"
                </p>
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 rounded-full bg-gradient-to-br from-accent to-secondary" />
                  <div>
                    <div className="font-bold text-sm uppercase tracking-widest">{t.name}</div>
                    <div className="text-xs text-text/40 font-mono uppercase tracking-widest">{t.role}</div>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="py-48">
        <div className="max-w-3xl mx-auto px-6">
          <h2 className="text-5xl font-serif font-light mb-20 text-center">Solar <span className="italic text-gradient">Insights</span></h2>
          <div className="space-y-6">
            {faqs.map((faq, idx) => (
              <div key={idx} className="glass rounded-3xl overflow-hidden transition-all duration-500">
                <button 
                  className="w-full p-10 flex items-center justify-between text-left hover:bg-text/5 transition-colors"
                  onClick={() => setOpenFaq(openFaq === idx ? null : idx)}
                >
                  <span className="font-serif italic text-2xl">{faq.q}</span>
                  <div className={`w-10 h-10 rounded-full border border-text/10 flex items-center justify-center transition-transform duration-500 ${openFaq === idx ? 'rotate-45 bg-text text-bg' : ''}`}>
                    <Plus className="w-5 h-5" />
                  </div>
                </button>
                {openFaq === idx && (
                  <motion.div 
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: "auto", opacity: 1 }}
                    className="px-10 pb-10 text-text/40 font-light leading-relaxed"
                  >
                    {faq.a}
                  </motion.div>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="py-32 relative overflow-hidden">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid lg:grid-cols-2 gap-24 items-start">
            <div>
              <h2 className="text-5xl md:text-7xl font-serif font-light mb-10 leading-tight">Connect with the <br /><span className="italic text-gradient">Sun.</span></h2>
              <p className="text-text/40 text-lg font-light mb-16 max-w-md">
                Whether you're ready to begin a transformation or simply wish to inquire about our vision, we're here to bridge the gap.
              </p>
              
              <div className="space-y-10">
                <div className="flex items-center gap-6 group">
                  <div className="w-14 h-14 rounded-2xl glass flex items-center justify-center text-accent group-hover:bg-accent group-hover:text-white transition-all duration-500">
                    <Mail className="w-6 h-6" />
                  </div>
                  <div>
                    <div className="text-[10px] font-mono uppercase tracking-widest text-text/30 mb-1">Email</div>
                    <div className="text-lg font-serif italic">vision@sun.decor</div>
                  </div>
                </div>

                <div className="flex items-center gap-6 group">
                  <div className="w-14 h-14 rounded-2xl glass flex items-center justify-center text-secondary group-hover:bg-secondary group-hover:text-white transition-all duration-500">
                    <Phone className="w-6 h-6" />
                  </div>
                  <div>
                    <div className="text-[10px] font-mono uppercase tracking-widest text-text/30 mb-1">Phone</div>
                    <div className="text-lg font-serif italic">+1 (888) 555-SOLAR</div>
                  </div>
                </div>

                <div className="flex items-center gap-6 group">
                  <div className="w-14 h-14 rounded-2xl glass flex items-center justify-center text-accent group-hover:bg-accent group-hover:text-white transition-all duration-500">
                    <MapPin className="w-6 h-6" />
                  </div>
                  <div>
                    <div className="text-[10px] font-mono uppercase tracking-widest text-text/30 mb-1">Studio</div>
                    <div className="text-lg font-serif italic">777 Radiance Way, Design District</div>
                  </div>
                </div>
              </div>
            </div>

            <motion.div 
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="glass p-12 md:p-16 rounded-[3rem] relative"
            >
              <div className="absolute top-0 right-0 p-8">
                <SunMedium className="w-8 h-8 text-accent/20" />
              </div>
              <form className="space-y-8" onSubmit={(e) => e.preventDefault()}>
                <div className="grid md:grid-cols-2 gap-8">
                  <div className="space-y-2">
                    <label className="text-[10px] font-mono uppercase tracking-widest text-text/40 ml-4">Name</label>
                    <input 
                      type="text" 
                      placeholder="Your Name"
                      className="w-full px-8 py-5 rounded-2xl bg-text/5 border border-text/10 focus:border-accent/50 focus:outline-none transition-all placeholder:text-text/10"
                    />
                  </div>
                  <div className="space-y-2">
                    <label className="text-[10px] font-mono uppercase tracking-widest text-text/40 ml-4">Email</label>
                    <input 
                      type="email" 
                      placeholder="Your Email"
                      className="w-full px-8 py-5 rounded-2xl bg-text/5 border border-text/10 focus:border-accent/50 focus:outline-none transition-all placeholder:text-text/10"
                    />
                  </div>
                </div>
                <div className="space-y-2">
                  <label className="text-[10px] font-mono uppercase tracking-widest text-text/40 ml-4">Message</label>
                  <textarea 
                    rows={5}
                    placeholder="Tell us about your vision..."
                    className="w-full px-8 py-5 rounded-2xl bg-text/5 border border-text/10 focus:border-accent/50 focus:outline-none transition-all placeholder:text-text/10 resize-none"
                  />
                </div>
                <button className="w-full py-6 rounded-2xl bg-gradient-to-r from-accent to-secondary text-white font-bold uppercase tracking-[0.2em] hover:scale-[1.02] transition-all duration-500 flex items-center justify-center gap-4 group">
                  Send Message
                  <Send className="w-5 h-5 group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
                </button>
              </form>
            </motion.div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-32 px-6">
        <div className="max-w-7xl mx-auto">
          <div className="relative rounded-[4rem] p-16 md:p-32 text-center overflow-hidden border border-text/10">
            <div className="absolute inset-0 bg-gradient-to-br from-accent/20 via-bg to-secondary/20 -z-10" />
            <div className="absolute top-0 left-0 w-full h-full bg-[url('https://www.transparenttextures.com/patterns/carbon-fibre.png')] opacity-10 -z-10" />
            
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
            >
              <h2 className="text-5xl md:text-8xl font-serif font-light mb-12 max-w-4xl mx-auto leading-tight">
                Begin Your <span className="italic text-gradient">Radiance.</span>
              </h2>
              <p className="text-text/50 text-xl font-light mb-16 max-w-2xl mx-auto">
                Step into the future of living. Our designers are ready to translate your dreams into a solar reality.
              </p>
              <button className="bg-text text-bg px-16 py-6 rounded-full font-bold text-lg uppercase tracking-[0.2em] hover:scale-105 transition-all duration-500 shadow-[0_0_50px_-10px_rgba(245,158,11,0.3)]">
                Book a Session
              </button>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="pt-48 pb-12 relative">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid md:grid-cols-4 gap-24 mb-32">
            <div className="col-span-2">
              <div className="flex items-center gap-3 mb-12">
                <div className="w-10 h-10 bg-gradient-to-br from-accent to-secondary rounded-full flex items-center justify-center">
                  <SunMedium className="w-5 h-5 text-white" />
                </div>
                <span className="text-3xl font-serif font-light tracking-[0.2em] uppercase">SUN DECOR</span>
              </div>
              <p className="text-text/30 font-light text-lg max-w-sm mb-12 leading-relaxed italic">
                "Light is the ultimate architect. We just follow its lead."
              </p>
              <div className="flex gap-6">
                {[
                  { icon: <Instagram className="w-5 h-5" />, color: 'hover:bg-pink-500' },
                  { icon: <Twitter className="w-5 h-5" />, color: 'hover:bg-blue-400' },
                  { icon: <Facebook className="w-5 h-5" />, color: 'hover:bg-blue-600' }
                ].map((social, i) => (
                  <motion.a 
                    key={i}
                    href="#" 
                    whileHover={{ scale: 1.2, rotate: 8 }}
                    whileTap={{ scale: 0.9 }}
                    className={`w-12 h-12 rounded-full border border-text/10 flex items-center justify-center transition-all duration-500 ${social.color} hover:text-white hover:border-transparent`}
                  >
                    {social.icon}
                  </motion.a>
                ))}
              </div>
            </div>
            
            <div>
              <h4 className="text-[10px] font-mono uppercase tracking-[0.4em] text-accent mb-12">Navigation</h4>
              <ul className="flex flex-col gap-6 text-sm font-light text-text/40">
                <li><a href="#" className="hover:text-text transition-colors">The Studio</a></li>
                <li><a href="#" className="hover:text-text transition-colors">Collections</a></li>
                <li><a href="#" className="hover:text-text transition-colors">Artisans</a></li>
                <li><a href="#" className="hover:text-text transition-colors">Contact</a></li>
              </ul>
            </div>

            <div>
              <h4 className="text-[10px] font-mono uppercase tracking-[0.4em] text-secondary mb-12">Legal</h4>
              <ul className="flex flex-col gap-6 text-sm font-light text-text/40">
                <li><a href="#" className="hover:text-text transition-colors">Privacy</a></li>
                <li><a href="#" className="hover:text-text transition-colors">Terms</a></li>
                <li><a href="#" className="hover:text-text transition-colors">Cookies</a></li>
              </ul>
            </div>
          </div>
          
          <div className="pt-12 border-t border-text/5 flex flex-col md:flex-row justify-between items-center gap-8 text-[9px] font-mono uppercase tracking-[0.5em] text-text/10">
            <p>© 2024 SUN DECOR STUDIO. ILLUMINATED BY THE FUTURE.</p>
            <div className="flex gap-12">
              <span>SOLAR DESIGN</span>
              <span>GLOBAL VISION</span>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
