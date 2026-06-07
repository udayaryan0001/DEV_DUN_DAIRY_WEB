import { useEffect, useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { ArrowRight, Play, ChevronDown } from 'lucide-react';

export default function Hero() {
  const containerRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end start"]
  });

  const y = useTransform(scrollYProgress, [0, 1], [0, 200]);
  const opacity = useTransform(scrollYProgress, [0, 0.5], [1, 0]);
  const scale = useTransform(scrollYProgress, [0, 0.5], [1, 0.9]);

  const scrollToProducts = () => {
    const element = document.querySelector('#products');
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const scrollToContact = () => {
    const element = document.querySelector('#contact');
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const scrollToNext = () => {
    const element = document.querySelector('#about');
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section
      ref={containerRef}
      id="home"
      className="relative min-h-screen w-full overflow-hidden bg-gradient-to-br from-accent via-white to-blue-50"
    >
      {/* Animated Background Elements */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        {/* Gradient Orbs */}
        <motion.div
          animate={{
            scale: [1, 1.2, 1],
            opacity: [0.3, 0.5, 0.3],
          }}
          transition={{
            duration: 8,
            repeat: Infinity,
            ease: "easeInOut",
          }}
          className="absolute -top-40 -left-40 w-96 h-96 bg-primary/20 rounded-full blur-3xl"
        />
        <motion.div
          animate={{
            scale: [1, 1.1, 1],
            opacity: [0.2, 0.4, 0.2],
          }}
          transition={{
            duration: 6,
            repeat: Infinity,
            ease: "easeInOut",
            delay: 1,
          }}
          className="absolute top-1/2 -right-40 w-80 h-80 bg-secondary/20 rounded-full blur-3xl"
        />
        <motion.div
          animate={{
            scale: [1, 1.15, 1],
            opacity: [0.2, 0.3, 0.2],
          }}
          transition={{
            duration: 7,
            repeat: Infinity,
            ease: "easeInOut",
            delay: 2,
          }}
          className="absolute -bottom-40 left-1/3 w-96 h-96 bg-accent rounded-full blur-3xl"
        />

        {/* Floating Milk Drops */}
        {[...Array(6)].map((_, i) => (
          <motion.div
            key={i}
            initial={{ y: 100 + i * 50, opacity: 0 }}
            animate={{
              y: [-20, -100, -20],
              opacity: [0.3, 0.6, 0.3],
              x: [0, i % 2 === 0 ? 20 : -20, 0],
            }}
            transition={{
              duration: 8 + i * 2,
              repeat: Infinity,
              ease: "easeInOut",
              delay: i * 0.5,
            }}
            className="absolute rounded-full bg-white/40 backdrop-blur-sm"
            style={{
              width: 20 + i * 10,
              height: 20 + i * 10,
              left: `${10 + i * 15}%`,
              top: `${60 + (i % 3) * 10}%`,
            }}
          />
        ))}

        {/* Grid Pattern */}
        <div 
          className="absolute inset-0 opacity-[0.03]"
          style={{
            backgroundImage: `
              linear-gradient(to right, #2E7D32 1px, transparent 1px),
              linear-gradient(to bottom, #2E7D32 1px, transparent 1px)
            `,
            backgroundSize: '60px 60px',
          }}
        />
      </div>

      {/* Main Content */}
      <motion.div
        style={{ y, opacity, scale }}
        className="relative z-10 min-h-screen flex items-center"
      >
        <div className="container-custom">
          <div className="grid lg:grid-cols-2 gap-12 lg:gap-8 items-center">
            {/* Left Content */}
            <div className="order-2 lg:order-1 text-center lg:text-left">
              {/* Badge */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.2 }}
                className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 text-primary text-sm font-medium mb-6"
              >
                <span className="w-2 h-2 rounded-full bg-primary animate-pulse" />
                Premium Quality Since 2009
              </motion.div>

              {/* Headline */}
              <motion.h1
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 0.3 }}
                className="heading-1 text-text mb-6"
              >
                <span className="block">Pure Freshness</span>
                <span className="block gradient-text">Delivered Every Day</span>
              </motion.h1>

              {/* Subheadline */}
              <motion.p
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 0.4 }}
                className="body-large text-text-light max-w-xl mx-auto lg:mx-0 mb-8"
              >
                From our farms to your family – experience the taste of
                farm-fresh dairy, crafted with care and delivered with love.
              </motion.p>

              {/* CTA Buttons */}
              <motion.div
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 0.5 }}
                className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start"
              >
                <button
                  onClick={scrollToProducts}
                  className="btn-primary flex items-center justify-center gap-2 group"
                >
                  Explore Products
                  <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
                </button>
                <button
                  onClick={scrollToContact}
                  className="btn-secondary"
                >
                  Contact Us
                </button>
              </motion.div>

              {/* Trust Badges */}
              <motion.div
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 0.6 }}
                className="mt-12 flex flex-wrap items-center justify-center lg:justify-start gap-6"
              >
                <div className="flex items-center gap-2 text-text-light text-sm">
                  <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center">
                    <svg className="w-5 h-5 text-primary" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                    </svg>
                  </div>
                  <span>FSSAI Certified</span>
                </div>
                <div className="flex items-center gap-2 text-text-light text-sm">
                  <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center">
                    <svg className="w-5 h-5 text-primary" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                    </svg>
                  </div>
                  <span>ISO 22000</span>
                </div>
              </motion.div>
            </div>

            {/* Right Content - Visual */}
            <div className="order-1 lg:order-2 relative">
              <motion.div
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 1, delay: 0.3, ease: [0.22, 1, 0.36, 1] }}
                className="relative"
              >
                {/* Main Image Container */}
                <div className="relative w-full aspect-square max-w-lg mx-auto">
                  {/* Background Blob */}
                  <motion.div
                    animate={{
                      scale: [1, 1.1, 1],
                      rotate: [0, 5, 0],
                    }}
                    transition={{
                      duration: 8,
                      repeat: Infinity,
                      ease: "easeInOut",
                    }}
                    className="absolute inset-0 bg-gradient-to-br from-primary/20 via-secondary/10 to-accent rounded-full blur-3xl"
                  />

                  {/* Animated Rings */}
                  {[...Array(3)].map((_, i) => (
                    <motion.div
                      key={i}
                      initial={{ scale: 0.8, opacity: 0 }}
                      animate={{
                        scale: [1, 1.2, 1],
                        opacity: [0.3, 0.1, 0.3],
                      }}
                      transition={{
                        duration: 4,
                        repeat: Infinity,
                        delay: i * 0.8,
                        ease: "easeInOut",
                      }}
                      className="absolute inset-0 border-2 border-primary/20 rounded-full"
                      style={{ transform: `scale(${1 + i * 0.15})` }}
                    />
                  ))}

                  {/* Main Visual - SVG Milk Bottle Illustration */}
                  <motion.div
                    animate={{ y: [0, -15, 0] }}
                    transition={{
                      duration: 4,
                      repeat: Infinity,
                      ease: "easeInOut",
                    }}
                    className="absolute inset-0 flex items-center justify-center"
                  >
                    <svg viewBox="0 0 400 500" className="w-full h-full max-w-[80%] drop-shadow-2xl">
                      {/* Milk Bottle */}
                      <defs>
                        <linearGradient id="bottleGradient" x1="0%" y1="0%" x2="100%" y2="100%">
                          <stop offset="0%" stopColor="#FFFFFF" />
                          <stop offset="50%" stopColor="#F5F5F5" />
                          <stop offset="100%" stopColor="#E8E8E8" />
                        </linearGradient>
                        <linearGradient id="milkGradient" x1="0%" y1="0%" x2="0%" y2="100%">
                          <stop offset="0%" stopColor="#FFFFFF" />
                          <stop offset="100%" stopColor="#FFF8E7" />
                        </linearGradient>
                        <linearGradient id="labelGradient" x1="0%" y1="0%" x2="100%" y2="100%">
                          <stop offset="0%" stopColor="#2E7D32" />
                          <stop offset="100%" stopColor="#1B5E20" />
                        </linearGradient>
                        <linearGradient id="capGradient" x1="0%" y1="0%" x2="100%" y2="100%">
                          <stop offset="0%" stopColor="#4FC3F7" />
                          <stop offset="100%" stopColor="#0288D1" />
                        </linearGradient>
                        <filter id="glow" x="-50%" y="-50%" width="200%" height="200%">
                          <feGaussianBlur stdDeviation="3" result="coloredBlur"/>
                          <feMerge>
                            <feMergeNode in="coloredBlur"/>
                            <feMergeNode in="SourceGraphic"/>
                          </feMerge>
                        </filter>
                      </defs>

                      {/* Bottle Shadow */}
                      <ellipse cx="200" cy="460" rx="80" ry="15" fill="rgba(0,0,0,0.1)" />

                      {/* Bottle Body */}
                      <path
                        d="M140,120 
                           L140,80 
                           Q140,60 160,60 
                           L240,60 
                           Q260,60 260,80 
                           L260,120
                           Q280,140 280,180
                           L280,400
                           Q280,440 240,450
                           L160,450
                           Q120,440 120,400
                           L120,180
                           Q120,140 140,120 Z"
                        fill="url(#bottleGradient)"
                        stroke="#E0E0E0"
                        strokeWidth="1"
                      />

                      {/* Milk Fill */}
                      <path
                        d="M125,200
                           L125,400
                           Q125,435 160,445
                           L240,445
                           Q275,435 275,400
                           L275,200
                           Q200,220 125,200 Z"
                        fill="url(#milkGradient)"
                      />

                      {/* Milk Surface */}
                      <ellipse cx="200" cy="200" rx="75" ry="12" fill="#FFFFFF" opacity="0.9" />

                      {/* Label */}
                      <rect x="130" y="240" width="140" height="120" rx="10" fill="url(#labelGradient)" />
                      
                      {/* Label Text */}
                      <text x="200" y="280" textAnchor="middle" fill="white" fontSize="20" fontWeight="bold" fontFamily="system-ui">DEVDOON</text>
                      <text x="200" y="305" textAnchor="middle" fill="rgba(255,255,255,0.8)" fontSize="10" fontFamily="system-ui">PREMIUM QUALITY</text>
                      <text x="200" y="330" textAnchor="middle" fill="white" fontSize="12" fontWeight="600" fontFamily="system-ui">FRESH MILK</text>
                      <text x="200" y="345" textAnchor="middle" fill="rgba(255,255,255,0.6)" fontSize="8" fontFamily="system-ui">500ml</text>

                      {/* Bottle Cap */}
                      <rect x="155" y="45" width="90" height="20" rx="5" fill="url(#capGradient)" />
                      <rect x="160" y="40" width="80" height="8" rx="4" fill="#0288D1" />

                      {/* Highlights */}
                      <ellipse cx="150" cy="200" rx="8" ry="30" fill="white" opacity="0.3" filter="url(#glow)" />
                      <ellipse cx="260" cy="250" rx="5" ry="20" fill="white" opacity="0.2" />
                    </svg>
                  </motion.div>

                  {/* Floating Elements */}
                  <motion.div
                    animate={{
                      y: [0, -20, 0],
                      rotate: [0, 5, 0],
                    }}
                    transition={{
                      duration: 5,
                      repeat: Infinity,
                      ease: "easeInOut",
                    }}
                    className="absolute top-10 right-10 w-20 h-20 bg-gradient-to-br from-secondary/30 to-secondary/10 rounded-2xl backdrop-blur-sm border border-white/50 shadow-lg flex items-center justify-center"
                  >
                    <span className="text-2xl font-bold text-primary">100%</span>
                  </motion.div>

                  <motion.div
                    animate={{
                      y: [0, 15, 0],
                      rotate: [0, -5, 0],
                    }}
                    transition={{
                      duration: 4,
                      repeat: Infinity,
                      ease: "easeInOut",
                      delay: 1,
                    }}
                    className="absolute bottom-20 left-10 px-4 py-2 bg-white/80 backdrop-blur-sm rounded-full shadow-lg border border-white/50"
                  >
                    <span className="text-sm font-medium text-text">Farm Fresh Daily</span>
                  </motion.div>
                </div>
              </motion.div>
            </div>
          </div>
        </div>

        {/* Scroll Indicator */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.5, duration: 0.8 }}
          className="absolute bottom-8 left-1/2 -translate-x-1/2 z-20"
        >
          <button
            onClick={scrollToNext}
            className="flex flex-col items-center gap-2 text-text-light hover:text-primary transition-colors duration-300"
          >
            <span className="text-sm font-medium">Scroll to explore</span>
            <motion.div
              animate={{ y: [0, 8, 0] }}
              transition={{
                duration: 1.5,
                repeat: Infinity,
                ease: "easeInOut",
              }}
            >
              <ChevronDown className="w-6 h-6" />
            </motion.div>
          </button>
        </motion.div>
      </motion.div>
    </section>
  );
}
