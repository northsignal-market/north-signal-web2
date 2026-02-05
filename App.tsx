import React from 'react';
import { 
  ArrowRight, 
  TrendingUp,
  ArrowUpRight,
  Linkedin,
  MessageCircle
} from 'lucide-react';
import { motion } from 'framer-motion';
import { Navbar } from './components/Navbar';
import { ResultsChart } from './components/ResultsChart';
import { Logo } from './components/Logo';
import { TESTIMONIALS, NAVIGATION_LINKS } from './constants';

// Animation variants
const fadeInUp = {
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.8, ease: "easeOut" } }
};

const staggerContainer = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.15
    }
  }
};

// Interface for Client Logos
interface ClientLogoItem {
  type: string;
  text?: string;
  src?: string;
  alt?: string;
  className?: string; // Optional custom class for sizing overrides
}

// Data for Client Logos
const CLIENT_LOGOS_TOP: ClientLogoItem[] = [
  { type: 'img', src: 'https://i.ibb.co/spd2s9Pn/image-da274d13-5292-4092-ad34-a7b824eec904-Photoroom.png', alt: 'Partner 1' },
  { 
    type: 'img', 
    src: 'https://i.ibb.co/M5snYssL/242559958-412559520285337-7722334548683934347-n-Photoroom.png', 
    alt: 'Partner New',
    className: 'h-32 md:h-44' // Increased size significantly
  },
  { type: 'text', text: 'VITAL' },
  { type: 'img', src: 'https://i.ibb.co/23tk30S0/logo-360-mas-grande2.png', alt: '360', className: 'h-32 md:h-44' }, // Custom larger size
  { type: 'text', text: 'ALPHAWAVE' },
  { type: 'text', text: 'CORESYSTEM' },
];

const CLIENT_LOGOS_BOTTOM: ClientLogoItem[] = [
  { type: 'text', text: 'NEXUS' },
  { type: 'img', src: 'https://i.ibb.co/23tk30S0/logo-360-mas-grande2.png', alt: '360', className: 'h-32 md:h-44' }, // Custom larger size
  { type: 'text', text: 'STRATA' },
  { type: 'img', src: 'https://i.ibb.co/spd2s9Pn/image-da274d13-5292-4092-ad34-a7b824eec904-Photoroom.png', alt: 'Partner 1' },
  { type: 'text', text: 'VELOCITY' },
];

// Data for Partners (Meta/Google)
const PARTNERS = [
  { name: 'Meta Business Partner', src: 'https://upload.wikimedia.org/wikipedia/commons/7/7b/Meta_Platforms_Inc._logo.svg' },
  { name: 'Google Ads Certified Partner', src: 'https://upload.wikimedia.org/wikipedia/commons/2/2f/Google_2015_logo.svg' },
];

// Founders Data
const FOUNDERS = [
  {
    name: "Andrés Biggs",
    role: "Head of Growth Strategy",
    bio: "Estrategia y ejecución de Paid Media. Mi foco es simple: estructura escalable + decisiones con datos para bajar CPA y sostener el crecimiento.",
    image: "https://i.ibb.co/wZq8KSmH/Whats-App-Image-2026-02-04-at-2-55-28-PM.jpg", 
    linkedin: "#"
  },
  {
    name: "Jose Colantuoni",
    role: "Technical Lead & Analytics",
    bio: "Tracking, medición y reporting. Me encargo de que los datos sean consistentes para optimizar con confianza y mejorar ROAS sin adivinar.",
    image: "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?q=80&w=1887&auto=format&fit=crop&ixlib=rb-4.0.3",
    linkedin: "#"
  }
];

interface MarqueeItemProps {
  item: ClientLogoItem;
}

const MarqueeItem: React.FC<MarqueeItemProps> = ({ item }) => (
  <div className="mx-12 md:mx-20 flex items-center justify-center min-w-[150px]">
    {item.type === 'img' ? (
      <img 
        src={item.src} 
        alt={item.alt} 
        className={`${item.className || 'h-20 md:h-28'} w-auto object-contain opacity-50 hover:opacity-100 grayscale hover:grayscale-0 transition-all duration-500`}
      />
    ) : (
      <span className="text-3xl md:text-5xl font-bold text-white/20 tracking-tighter hover:text-white transition-colors cursor-default whitespace-nowrap">
        {item.text}
      </span>
    )}
  </div>
);

function App() {

  // Custom scroll handler
  const handleScrollTo = (e: React.MouseEvent<HTMLAnchorElement>, id: string) => {
    e.preventDefault(); 
    const element = document.querySelector(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <div className="bg-navy min-h-screen text-white overflow-x-hidden font-sans selection:bg-electric selection:text-navy">
      <Navbar />

      {/* HERO SECTION */}
      <section className="relative min-h-screen flex items-center justify-center pt-24 md:pt-32 overflow-hidden">
        {/* Dynamic Background */}
        <div className="absolute top-0 left-0 w-full h-full overflow-hidden z-0 pointer-events-none">
           <div className="absolute top-[-20%] left-[-10%] w-[600px] h-[600px] bg-primary/20 rounded-full mix-blend-screen filter blur-[100px] animate-blob"></div>
           <div className="absolute bottom-[-10%] right-[-10%] w-[500px] h-[500px] bg-electric/10 rounded-full mix-blend-screen filter blur-[120px] animate-blob animation-delay-2000"></div>
           <div className="absolute top-[30%] left-[40%] w-[300px] h-[300px] bg-purple-900/20 rounded-full mix-blend-screen filter blur-[100px] animate-blob animation-delay-4000"></div>
        </div>

        {/* Minimalist Interactive Menu */}
        <div className="absolute right-6 md:right-12 top-1/2 -translate-y-1/2 z-20 hidden lg:flex flex-col items-end gap-6">
          {NAVIGATION_LINKS.map((link, index) => (
            <a
              key={link.name}
              href={link.href}
              onClick={(e) => handleScrollTo(e, link.href)}
              className="group flex items-center gap-4 cursor-pointer py-2"
            >
              <span className="text-sm font-thin tracking-[0.2em] text-white opacity-0 -translate-x-4 group-hover:opacity-100 group-hover:translate-x-0 transition-all duration-500 ease-out whitespace-nowrap uppercase">
                {link.name}
              </span>
              <div className="relative flex items-center justify-end">
                <span className="text-[10px] font-mono text-gray-600 group-hover:text-electric transition-colors duration-300 mr-3">0{index + 1}</span>
                <div className="w-8 h-[1px] bg-white/20 group-hover:bg-electric group-hover:w-16 transition-all duration-500 ease-out"></div>
              </div>
            </a>
          ))}
        </div>

        <div className="container mx-auto px-6 md:px-12 relative z-10 flex flex-col items-center justify-center text-center">
          <motion.div 
            initial="hidden"
            animate="visible"
            variants={staggerContainer}
            className="max-w-5xl mx-auto flex flex-col items-center -mt-16 md:-mt-24"
          >
              <motion.div variants={fadeInUp} className="mb-6 scale-90 md:scale-100">
                 <Logo variant="symbol-blue" width={220} />
              </motion.div>
              
              <motion.div variants={fadeInUp} className="mb-6">
                 <span className="text-electric font-bold tracking-[0.3em] uppercase text-sm md:text-base">Signal over Noise.</span>
              </motion.div>

              <motion.h1 variants={fadeInUp} className="text-4xl md:text-6xl lg:text-7xl font-bold mb-8 tracking-tight leading-tight">
                <span className="text-white">Agencia de marketing digital enfocada en </span>
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-electric via-blue-400 to-white text-glow">
                  Paid Ads.
                </span>
              </motion.h1>
              
              <motion.div variants={fadeInUp} className="max-w-3xl mx-auto mb-12">
                <p className="text-lg md:text-xl text-gray-400 font-thin tracking-wide leading-relaxed mb-6">
                  Meta Ads y Google Ads para eCommerce, SaaS y servicios (B2B y B2C). <br className="hidden md:block"/>
                  Enfocados en tres resultados: más visibilidad, más contactos y más ventas.
                </p>
                <p className="text-sm text-gray-500 uppercase tracking-widest font-medium">
                  Operamos en Norteamérica, Sudamérica y Europa.
                </p>
              </motion.div>
              
              <motion.div variants={fadeInUp}>
                <a 
                  href="https://wa.me/5491125171648?text=Hola%20North%20Signal%2C%20quiero%20escalar%20mis%20campa%C3%B1as%20de%20Paid%20Ads." 
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group relative px-10 py-5 bg-electric text-navy font-bold rounded-full overflow-hidden transition-all hover:bg-white hover:scale-105 inline-flex items-center shadow-[0_0_40px_-10px_rgba(0,212,255,0.5)]"
                >
                  <span className="relative flex items-center gap-3 tracking-wide uppercase text-sm">
                    <MessageCircle size={20} /> Hablar por WhatsApp
                  </span>
                </a>
                <p className="text-xs text-gray-500 mt-4 tracking-wide">Respuesta en menos de 24h hábiles.</p>
              </motion.div>
          </motion.div>
        </div>
      </section>

      {/* CLIENT LOGO STRIP (Double Marquee) */}
      <div className="pt-20 pb-8 overflow-hidden">
        <div className="container mx-auto px-6 mb-12">
          <p className="text-center text-xs text-gray-600 uppercase tracking-[0.3em] font-medium">Marcas que trabajaron con nosotros</p>
        </div>
        
        {/* Row 1: Left */}
        <div className="flex w-full mb-12 relative z-10">
          <div className="flex animate-scroll min-w-full shrink-0">
             {CLIENT_LOGOS_TOP.map((item, idx) => <MarqueeItem key={idx} item={item} />)}
             {CLIENT_LOGOS_TOP.map((item, idx) => <MarqueeItem key={`dup-${idx}`} item={item} />)}
             {CLIENT_LOGOS_TOP.map((item, idx) => <MarqueeItem key={`dup2-${idx}`} item={item} />)}
          </div>
          <div className="flex animate-scroll min-w-full shrink-0">
             {CLIENT_LOGOS_TOP.map((item, idx) => <MarqueeItem key={`b-${idx}`} item={item} />)}
             {CLIENT_LOGOS_TOP.map((item, idx) => <MarqueeItem key={`b-dup-${idx}`} item={item} />)}
             {CLIENT_LOGOS_TOP.map((item, idx) => <MarqueeItem key={`b-dup2-${idx}`} item={item} />)}
          </div>
        </div>

        {/* Row 2: Right */}
        <div className="flex w-full relative z-10">
          <div className="flex animate-scroll-reverse min-w-full shrink-0">
             {CLIENT_LOGOS_BOTTOM.map((item, idx) => <MarqueeItem key={idx} item={item} />)}
             {CLIENT_LOGOS_BOTTOM.map((item, idx) => <MarqueeItem key={`dup-${idx}`} item={item} />)}
             {CLIENT_LOGOS_BOTTOM.map((item, idx) => <MarqueeItem key={`dup2-${idx}`} item={item} />)}
          </div>
          <div className="flex animate-scroll-reverse min-w-full shrink-0">
             {CLIENT_LOGOS_BOTTOM.map((item, idx) => <MarqueeItem key={`b-${idx}`} item={item} />)}
             {CLIENT_LOGOS_BOTTOM.map((item, idx) => <MarqueeItem key={`b-dup-${idx}`} item={item} />)}
             {CLIENT_LOGOS_BOTTOM.map((item, idx) => <MarqueeItem key={`b-dup2-${idx}`} item={item} />)}
          </div>
        </div>
      </div>

      {/* SERVICES */}
      <section id="servicios" className="py-24 relative overflow-hidden">
        <div className="container mx-auto px-6 md:px-12 relative z-10">
          <div className="flex flex-col md:flex-row justify-between items-end mb-20 gap-8">
            <div className="max-w-3xl">
              <div className="flex items-center gap-3 mb-4">
                  <div className="w-12 h-[1px] bg-electric"></div>
                  <span className="text-electric font-bold tracking-[0.2em] text-xs uppercase">Nuestra Expertise</span>
              </div>
              <h2 className="text-5xl md:text-6xl lg:text-7xl font-bold tracking-tighter text-white mb-6">
                Especialización <span className="text-transparent bg-clip-text bg-gradient-to-r from-electric to-blue-500">Absoluta.</span>
              </h2>
              <p className="text-gray-400 text-lg font-light max-w-xl">
                Nos contratan por performance. Eso implica hacer bien lo que casi siempre falla: estructura, creatividad, optimización y medición.
              </p>
            </div>
            <div className="hidden md:flex gap-2">
               <div className="w-2 h-2 rounded-full bg-electric"></div>
               <div className="w-2 h-2 rounded-full bg-white/20"></div>
               <div className="w-2 h-2 rounded-full bg-white/20"></div>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 divide-y md:divide-y-0 md:divide-x divide-white/10">
            
            {/* Item 1 */}
            <motion.div 
              whileHover={{ backgroundColor: "rgba(255,255,255,0.01)" }}
              className="group relative p-8 md:p-12 transition-colors duration-300"
            >
              <div className="flex justify-between items-start mb-12">
                 <h3 className="text-3xl font-bold text-white group-hover:text-electric transition-colors tracking-tight">
                  Meta Ads
                 </h3>
                 <span className="text-4xl font-bold text-white/10 group-hover:text-electric/20 transition-colors">01</span>
              </div>
              
              <p className="text-gray-400 text-base leading-relaxed mb-12 font-light">
                Meta no se arregla “tocando botones”. Se arregla con un sistema: pruebas ordenadas, creativos que responden a una hipótesis y optimización basada en señales reales. El objetivo es claro: bajar CPA sin frenar el volumen.
              </p>

              <div className="flex flex-wrap gap-2 mt-auto">
                 <span className="text-xs uppercase tracking-wider text-gray-500 border-b border-transparent group-hover:border-electric group-hover:text-electric transition-all pb-0.5">Creative Strategy</span>
                 <span className="text-xs uppercase tracking-wider text-gray-500 border-b border-transparent group-hover:border-electric group-hover:text-electric transition-all pb-0.5 ml-4">Media Buying</span>
              </div>
            </motion.div>

            {/* Item 2 */}
            <motion.div 
              whileHover={{ backgroundColor: "rgba(255,255,255,0.01)" }}
              className="group relative p-8 md:p-12 transition-colors duration-300"
            >
              <div className="flex justify-between items-start mb-12">
                 <h3 className="text-3xl font-bold text-white group-hover:text-blue-500 transition-colors tracking-tight">
                  Google Ads
                 </h3>
                 <span className="text-4xl font-bold text-white/10 group-hover:text-blue-500/20 transition-colors">02</span>
              </div>
              
              <p className="text-gray-400 text-base leading-relaxed mb-12 font-light">
                Google es intención. Construimos Search para capturar demanda real, controlamos términos de búsqueda y ajustamos para que el presupuesto vaya a lo que convierte. Si el ROAS no está subiendo, se puede ver exactamente dónde se está perdiendo.
              </p>

              <div className="flex flex-wrap gap-2 mt-auto">
                 <span className="text-xs uppercase tracking-wider text-gray-500 border-b border-transparent group-hover:border-blue-500 group-hover:text-blue-500 transition-all pb-0.5">Search</span>
                 <span className="text-xs uppercase tracking-wider text-gray-500 border-b border-transparent group-hover:border-blue-500 group-hover:text-blue-500 transition-all pb-0.5 ml-4">PPC</span>
              </div>
            </motion.div>

            {/* Item 3 */}
            <motion.div 
              whileHover={{ backgroundColor: "rgba(255,255,255,0.01)" }}
              className="group relative p-8 md:p-12 transition-colors duration-300"
            >
              <div className="flex justify-between items-start mb-12">
                 <h3 className="text-3xl font-bold text-white group-hover:text-purple-500 transition-colors tracking-tight">
                  Analytics
                 </h3>
                 <span className="text-4xl font-bold text-white/10 group-hover:text-purple-500/20 transition-colors">03</span>
              </div>
              
              <p className="text-gray-400 text-base leading-relaxed mb-12 font-light">
                Si el tracking está mal, el ROAS también “miente”. Dejamos la medición lista para decidir sin discusiones: qué canal aporta, qué cuesta y qué se debe corregir para mejorar resultados.
              </p>

              <div className="flex flex-wrap gap-2 mt-auto">
                 <span className="text-xs uppercase tracking-wider text-gray-500 border-b border-transparent group-hover:border-purple-500 group-hover:text-purple-500 transition-all pb-0.5">Measurement</span>
                 <span className="text-xs uppercase tracking-wider text-gray-500 border-b border-transparent group-hover:border-purple-500 group-hover:text-purple-500 transition-all pb-0.5 ml-4">Reporting</span>
              </div>
            </motion.div>

          </div>

          {/* PARTNERS MARQUEE (Monochromatic) */}
          <div className="w-full mt-24 overflow-hidden opacity-40 hover:opacity-80 transition-opacity duration-500 grayscale">
             <div className="flex w-full">
               <div className="flex animate-scroll min-w-full shrink-0 items-center justify-around">
                  {/* Repeat 4 times to fill space since we only have 2 items */}
                  {[...PARTNERS, ...PARTNERS, ...PARTNERS, ...PARTNERS].map((p, i) => (
                    <div key={i} className="mx-12 md:mx-16 min-w-[200px] flex justify-center">
                      <img 
                        src={p.src} 
                        alt={p.name} 
                        className="h-14 md:h-16 w-auto object-contain brightness-0 invert"
                      />
                    </div>
                  ))}
               </div>
               <div className="flex animate-scroll min-w-full shrink-0 items-center justify-around">
                  {[...PARTNERS, ...PARTNERS, ...PARTNERS, ...PARTNERS].map((p, i) => (
                    <div key={`dup-${i}`} className="mx-12 md:mx-16 min-w-[200px] flex justify-center">
                      <img 
                        src={p.src} 
                        alt={p.name} 
                        className="h-14 md:h-16 w-auto object-contain brightness-0 invert"
                      />
                    </div>
                  ))}
               </div>
             </div>
          </div>
        </div>
      </section>

      {/* GROWTH SECTION */}
      <section id="metodologia" className="py-32 bg-navyLight relative overflow-hidden">
        {/* Soft Background Glow */}
        <div className="absolute right-0 top-1/4 w-[800px] h-[800px] bg-primary/10 rounded-full blur-[150px] pointer-events-none"></div>

        <div className="container mx-auto px-6 md:px-12 relative z-10">
          <div className="flex flex-col lg:flex-row items-center gap-24">
            
            <div className="lg:w-1/2">
               <div className="flex items-center gap-3 mb-4">
                  <div className="w-12 h-[1px] bg-electric"></div>
                  <span className="text-electric font-bold tracking-[0.2em] text-xs uppercase">Menos ruido. Más señal.</span>
               </div>
               <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-8 leading-[1.1] tracking-tighter">
                 Crecimiento Predecible, <br/> <span className="text-gray-500">No Suerte.</span>
               </h2>
               <p className="text-gray-400 text-lg mb-12 font-light leading-relaxed">
                 No prometemos magia. Prometemos proceso: entender qué pasa, ejecutar con foco y medir bien para escalar con criterio.
               </p>

               <div className="space-y-8">
                 <div className="flex gap-6 group">
                   <div className="flex-shrink-0 w-12 h-12 rounded-full bg-white/5 flex items-center justify-center text-white font-bold border border-white/10 group-hover:border-electric transition-colors">1</div>
                   <div>
                     <h4 className="text-xl font-bold mb-2">Auditoría Profunda</h4>
                     <p className="text-gray-500 font-light">Revisamos estructura de campañas, segmentación, creativos y calidad de datos. Entregamos un resumen simple de qué funciona y qué drena presupuesto.</p>
                   </div>
                 </div>
                 <div className="flex gap-6 group">
                   <div className="flex-shrink-0 w-12 h-12 rounded-full bg-white/5 flex items-center justify-center text-white font-bold border border-white/10 group-hover:border-electric transition-colors">2</div>
                   <div>
                     <h4 className="text-xl font-bold mb-2">Estructura + creativos</h4>
                     <p className="text-gray-500 font-light">Ordenamos la cuenta para aprender rápido. Lanzamos creativos orientados a performance con un plan semanal de pruebas.</p>
                   </div>
                 </div>
                 <div className="flex gap-6 group">
                   <div className="flex-shrink-0 w-12 h-12 rounded-full bg-electric text-navy flex items-center justify-center font-bold">3</div>
                   <div>
                     <h4 className="text-xl font-bold mb-2 text-white">Escalado con criterios</h4>
                     <p className="text-gray-500 font-light">Escalamos cuando los números lo sostienen. Presupuesto sube con reglas: CPA/ROAS, estabilidad y margen.</p>
                   </div>
                 </div>
               </div>
            </div>

            <div className="lg:w-1/2 w-full">
              <div className="relative">
                {/* Decorative Elements around chart */}
                <div className="absolute -inset-4 bg-gradient-to-r from-electric to-primary opacity-20 blur-xl rounded-[2.5rem]"></div>
                <div className="glass-card p-2 rounded-[2.5rem] bg-navy relative">
                   <div className="bg-navyLight/50 rounded-[2rem] p-6 md:p-8 overflow-hidden">
                      <div className="flex justify-between items-end mb-8">
                         <div>
                           <p className="text-gray-400 text-sm mb-1">Retorno de Inversión</p>
                           <h3 className="text-3xl font-bold text-white flex items-center gap-2">
                             +420% <TrendingUp size={24} className="text-green-400" />
                           </h3>
                         </div>
                         <div className="flex gap-2">
                           <span className="px-3 py-1 rounded-full bg-white/5 text-xs text-gray-400">6 Meses</span>
                         </div>
                      </div>
                      <ResultsChart />
                   </div>
                </div>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* MEET THE FOUNDERS */}
      <section className="py-24 border-t border-white/5 bg-navy relative overflow-hidden">
        <div className="container mx-auto px-6 md:px-12 relative z-10">
          <div className="mb-16">
            <div className="flex items-center gap-3 mb-4">
                <div className="w-12 h-[1px] bg-electric"></div>
                <span className="text-electric font-bold tracking-[0.2em] text-xs uppercase">DIRECTORES</span>
            </div>
            <h2 className="text-4xl md:text-5xl font-bold text-white mb-6 tracking-tighter">
              Leadership <span className="text-gray-600">.</span>
            </h2>
            <p className="text-gray-400 font-light max-w-lg">
              Vas a hablar con quienes trabajan la cuenta. Sin capas innecesarias.
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-x-12 gap-y-16">
            {FOUNDERS.map((founder, index) => (
              <div key={index} className="group flex flex-col md:flex-row gap-8 items-start">
                <div className="relative overflow-hidden rounded-2xl w-full md:w-48 h-64 md:h-48 flex-shrink-0">
                  <div className="absolute inset-0 bg-blue-500/10 mix-blend-overlay z-10 opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
                  <img 
                    src={founder.image} 
                    alt={founder.name} 
                    className="w-full h-full object-cover filter grayscale group-hover:grayscale-0 transition-all duration-700 ease-out transform group-hover:scale-105"
                  />
                </div>
                <div className="flex flex-col justify-center h-full pt-2">
                  <h3 className="text-2xl font-bold text-white mb-1">{founder.name}</h3>
                  <p className="text-electric text-sm tracking-widest uppercase mb-4 font-medium">{founder.role}</p>
                  <p className="text-gray-400 text-sm leading-relaxed font-light mb-4">
                    {founder.bio}
                  </p>
                  <a href={founder.linkedin} className="inline-flex items-center gap-2 text-xs text-gray-500 hover:text-white transition-colors">
                    <Linkedin size={14} /> Connect on LinkedIn
                  </a>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* TESTIMONIALS */}
      <section id="resultados" className="py-32 relative">
        <div className="container mx-auto px-6 md:px-12">
           <div className="mb-20 flex flex-col items-center text-center">
             <div className="flex flex-col items-center gap-4 mb-2">
                <span className="text-electric font-bold tracking-[0.2em] text-xs uppercase">SOCIAL PROOF</span>
             </div>
             <h2 className="text-4xl md:text-6xl font-bold text-white mb-6 tracking-tighter">
               Lo que dicen nuestros partners
             </h2>
             <div className="w-[1px] h-16 bg-gradient-to-b from-electric to-transparent opacity-50"></div>
           </div>
           
           <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
             {TESTIMONIALS.map((t) => (
               <div 
                 key={t.id} 
                 className="group p-10 rounded-3xl bg-white/5 border border-white/5 hover:border-white/10 transition-all duration-300 hover:bg-white/10"
               >
                 <div className="mb-8">
                   {[1,2,3,4,5].map(star => (
                     <span key={star} className="text-electric inline-block mr-1">★</span>
                   ))}
                 </div>
                 <p className="text-xl text-gray-200 leading-relaxed font-light mb-8 italic">
                   "{t.quote}"
                 </p>
                 <div className="flex items-center gap-4 border-t border-white/10 pt-6">
                   <div className="w-12 h-12 rounded-full bg-gradient-to-br from-gray-700 to-gray-900 flex items-center justify-center font-bold text-lg text-white group-hover:bg-electric group-hover:text-navy transition-colors">
                      {t.author.charAt(0)}
                   </div>
                   <div>
                     <p className="font-bold text-white text-base">{t.author}</p>
                     <p className="text-sm text-gray-400">{t.role}</p>
                   </div>
                 </div>
               </div>
             ))}
           </div>
        </div>
      </section>

      {/* CTA */}
      <section id="contacto" className="py-32 relative overflow-hidden">
         {/* Background Glows for CTA */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-electric/10 rounded-full blur-[120px] pointer-events-none"></div>
        <div className="absolute top-0 right-0 w-full h-px bg-gradient-to-r from-transparent via-white/10 to-transparent"></div>
        
        <div className="container mx-auto px-6 md:px-12 relative z-10">
          <div className="max-w-4xl mx-auto text-center">
            <h2 className="text-5xl md:text-7xl font-bold mb-8 tracking-tighter text-white">
              Hablemos por WhatsApp.
            </h2>
            <p className="text-xl md:text-2xl text-gray-300 mb-12 font-light leading-relaxed max-w-3xl mx-auto">
              Cuéntanos qué vendes y en qué estás invirtiendo hoy. <br className="hidden md:block"/>
              Te respondemos con tres cosas, sin vueltas:
            </p>
            
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-16 text-left max-w-3xl mx-auto">
                <div className="bg-white/5 p-6 rounded-2xl border border-white/5">
                    <span className="text-electric font-bold text-xl block mb-2">01</span>
                    <span className="text-gray-300">Qué está frenando tus resultados actuales.</span>
                </div>
                <div className="bg-white/5 p-6 rounded-2xl border border-white/5">
                    <span className="text-electric font-bold text-xl block mb-2">02</span>
                    <span className="text-gray-300">Qué haríamos nosotros primero.</span>
                </div>
                <div className="bg-white/5 p-6 rounded-2xl border border-white/5">
                    <span className="text-electric font-bold text-xl block mb-2">03</span>
                    <span className="text-gray-300">Qué métricas usaríamos para mejorar CPA y ROAS.</span>
                </div>
            </div>

            <div className="flex flex-col items-center">
              <a 
                href="https://wa.me/5491125171648?text=Hola%20North%20Signal%2C%20quiero%20escalar%20mis%20campa%C3%B1as%20de%20Paid%20Ads."
                target="_blank"
                rel="noopener noreferrer"
                className="group relative px-12 py-6 bg-electric text-navy font-bold rounded-full overflow-hidden transition-all hover:bg-white hover:scale-105 inline-flex items-center gap-3 shadow-[0_0_50px_-10px_rgba(0,212,255,0.6)]"
              >
                 <MessageCircle size={28} className="transition-transform group-hover:rotate-12" /> 
                 <span className="text-lg tracking-wide uppercase">HABLAR POR WHATSAPP</span>
              </a>
              <p className="text-sm text-gray-500 mt-8 tracking-wider uppercase font-medium">
                Sin compromiso • Respuesta en menos de 24h hábiles
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="bg-navy border-t border-white/5 py-12 relative z-10">
        <div className="container mx-auto px-6 md:px-12 flex flex-col md:flex-row justify-between items-center gap-8">
          <Logo variant="horizontal-reversed" width={140} />
          
          <div className="flex gap-8 text-sm text-gray-500 font-medium">
            <a href="#servicios" onClick={(e) => handleScrollTo(e, '#servicios')} className="hover:text-white transition-colors">Servicios</a>
            <a href="#resultados" onClick={(e) => handleScrollTo(e, '#resultados')} className="hover:text-white transition-colors">Casos</a>
            <a href="#contacto" onClick={(e) => handleScrollTo(e, '#contacto')} className="hover:text-white transition-colors">Contacto</a>
          </div>

          <p className="text-xs text-gray-700">© 2026 North Signal Agency.</p>
        </div>
      </footer>
    </div>
  );
}

export default App;