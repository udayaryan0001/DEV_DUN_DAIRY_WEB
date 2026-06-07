import { useRef, useEffect, useState } from 'react';
import { motion, useInView } from 'framer-motion';
import { Calendar, Users, Droplets, Heart, TrendingUp, Award } from 'lucide-react';

const stats = [
  {
    icon: Calendar,
    value: 15,
    suffix: '+',
    label: 'Years of Excellence',
    description: 'Delivering quality since 2009',
  },
  {
    icon: Users,
    value: 500,
    suffix: '+',
    label: 'Partner Farmers',
    description: 'Supporting local dairy farming',
  },
  {
    icon: Droplets,
    value: 10000,
    suffix: '+',
    label: 'Liters Daily',
    description: 'Fresh milk collected daily',
  },
  {
    icon: Heart,
    value: 50000,
    suffix: '+',
    label: 'Happy Customers',
    description: 'Families trust us daily',
  },
];

const additionalStats = [
  { icon: TrendingUp, value: '99.9%', label: 'Purity Rate' },
  { icon: Award, value: 'ISO 22000', label: 'Certified' },
  { icon: Calendar, value: '365', label: 'Days Service' },
  { icon: Users, value: '200+', label: 'Team Members' },
];

function AnimatedCounter({ value, suffix, duration = 2.5 }) {
  const [count, setCount] = useState(0);
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true });

  useEffect(() => {
    if (!isInView) return;

    let startTime = null;
    const startValue = 0;
    const endValue = value;

    const animate = (currentTime) => {
      if (!startTime) startTime = currentTime;
      const elapsed = currentTime - startTime;
      const progress = Math.min(elapsed / (duration * 1000), 1);

      // Easing function (easeOutExpo)
      const easeOutExpo = 1 - Math.pow(2, -10 * progress);

      const currentValue = Math.floor(startValue + (endValue - startValue) * easeOutExpo);
      setCount(currentValue);

      if (progress < 1) {
        requestAnimationFrame(animate);
      }
    };

    requestAnimationFrame(animate);
  }, [isInView, value, duration]);

  return (
    <span ref={ref} className="tabular-nums">
      {count.toLocaleString()}{suffix}
    </span>
  );
}

export default function Stats() {
  const sectionRef = useRef(null);
  const isInView = useInView(sectionRef, { once: true, margin: "-100px" });

  return (
    <section
      ref={sectionRef}
      className="relative py-20 lg:py-32 bg-gradient-to-b from-white via-primary/5 to-white overflow-hidden"
    >
      {/* Background Elements */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-0 left-1/4 w-96 h-96 bg-primary/5 rounded-full blur-3xl" />
        <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-secondary/5 rounded-full blur-3xl" />
      </div>

      <div className="container-custom relative z-10">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
          className="text-center max-w-3xl mx-auto mb-16 lg:mb-20"
        >
          <span className="inline-block px-4 py-2 rounded-full bg-primary/10 text-primary text-sm font-semibold mb-4">
            Our Journey
          </span>
          <h2 className="heading-2 text-text mb-6">
            Numbers That <span className="gradient-text">Speak</span>
          </h2>
          <p className="body-large text-text-light">
            Over the years, we have grown from a small dairy farm to one of the most
            trusted names in dairy. Here is our journey in numbers.
          </p>
        </motion.div>

        {/* Main Stats Grid */}
        <motion.div
          initial="hidden"
          animate={isInView ? "visible" : "hidden"}
          variants={{
            hidden: { opacity: 0 },
            visible: {
              opacity: 1,
              transition: { staggerChildren: 0.15 }
            }
          }}
          className="grid grid-cols-2 lg:grid-cols-4 gap-4 lg:gap-6 mb-12"
        >
          {stats.map((stat, index) => (
            <motion.div
              key={stat.label}
              variants={{
                hidden: { opacity: 0, y: 30, scale: 0.9 },
                visible: { opacity: 1, y: 0, scale: 1 }
              }}
              whileHover={{ y: -8, scale: 1.02 }}
              transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
              className="group relative"
            >
              <div className="relative p-6 lg:p-8 rounded-3xl bg-white border border-gray-100 shadow-lg shadow-gray-100/50 transition-all duration-500 group-hover:shadow-2xl overflow-hidden h-full">
                {/* Background Gradient */}
                <div className="absolute inset-0 bg-gradient-to-br from-primary/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />

                {/* Icon */}
                <div className="relative w-14 h-14 mb-4 rounded-2xl bg-gradient-to-br from-primary/10 to-primary/5 flex items-center justify-center transition-all duration-500 group-hover:scale-110">
                  <stat.icon className="w-7 h-7 text-primary" />
                </div>

                {/* Value */}
                <div className="relative mb-2">
                  <span className="text-4xl lg:text-5xl font-bold text-text">
                    <AnimatedCounter value={stat.value} suffix={stat.suffix} />
                  </span>
                </div>

                {/* Label */}
                <h3 className="relative text-lg font-semibold text-text mb-1">
                  {stat.label}
                </h3>

                {/* Description */}
                <p className="relative text-sm text-text-light">
                  {stat.description}
                </p>
              </div>
            </motion.div>
          ))}
        </motion.div>

        {/* Additional Stats Bar */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, delay: 0.6, ease: [0.22, 1, 0.36, 1] }}
          className="relative"
        >
          <div className="relative p-8 lg:p-10 rounded-3xl bg-gradient-to-r from-primary via-primary-dark to-primary overflow-hidden">
            {/* Background Pattern */}
            <div className="absolute inset-0 opacity-10">
              <svg className="w-full h-full" viewBox="0 0 100 100" preserveAspectRatio="none">
                <defs>
                  <pattern id="stats-grid" width="10" height="10" patternUnits="userSpaceOnUse">
                    <circle cx="1" cy="1" r="1" fill="white" />
                  </pattern>
                </defs>
                <rect width="100" height="100" fill="url(#stats-grid)" />
              </svg>
            </div>

            <div className="relative grid grid-cols-2 lg:grid-cols-4 gap-8">
              {additionalStats.map((stat, index) => (
                <motion.div
                  key={stat.label}
                  initial={{ opacity: 0, y: 20 }}
                  animate={isInView ? { opacity: 1, y: 0 } : {}}
                  transition={{ duration: 0.5, delay: 0.7 + index * 0.1 }}
                  className="text-center"
                >
                  <div className="inline-flex items-center justify-center w-12 h-12 rounded-2xl bg-white/20 backdrop-blur-sm mb-3">
                    <stat.icon className="w-6 h-6 text-white" />
                  </div>
                  <div className="text-2xl lg:text-3xl font-bold text-white mb-1">
                    {stat.value}
                  </div>
                  <div className="text-sm text-white/80">{stat.label}</div>
                </motion.div>
              ))}
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
