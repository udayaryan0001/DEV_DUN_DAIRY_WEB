import { useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import { Shield, Leaf, Award, CheckCircle, Droplets, Heart, Truck, Clock } from 'lucide-react';

const features = [
  {
    icon: Shield,
    title: '100% Pure Milk',
    description: 'No additives, no preservatives - just pure, wholesome milk straight from our farms.',
    color: 'from-emerald-400 to-emerald-600',
    bgColor: 'bg-emerald-50',
  },
  {
    icon: Leaf,
    title: 'Farm Fresh Daily',
    description: 'Our milk is collected fresh every morning and delivered to your doorstep within hours.',
    color: 'from-lime-400 to-green-600',
    bgColor: 'bg-green-50',
  },
  {
    icon: Award,
    title: 'Quality Guaranteed',
    description: 'Every batch is rigorously tested to meet the highest quality and safety standards.',
    color: 'from-amber-400 to-orange-600',
    bgColor: 'bg-amber-50',
  },
  {
    icon: CheckCircle,
    title: 'Hygienic Processing',
    description: 'State-of-the-art facilities ensure the highest standards of hygiene and safety.',
    color: 'from-blue-400 to-blue-600',
    bgColor: 'bg-blue-50',
  },
  {
    icon: Heart,
    title: 'Family Health First',
    description: 'Nutritious dairy products that support the health and wellbeing of your loved ones.',
    color: 'from-rose-400 to-rose-600',
    bgColor: 'bg-rose-50',
  },
  {
    icon: Truck,
    title: 'Free Home Delivery',
    description: 'Convenient doorstep delivery service ensuring freshness right to your home.',
    color: 'from-purple-400 to-purple-600',
    bgColor: 'bg-purple-50',
  },
];

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1,
      delayChildren: 0.2,
    },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 30 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.6,
      ease: [0.22, 1, 0.36, 1],
    },
  },
};

export default function WhyChooseUs() {
  const sectionRef = useRef(null);
  const isInView = useInView(sectionRef, { once: true, margin: "-100px" });

  return (
    <section
      id="about"
      ref={sectionRef}
      className="relative py-20 lg:py-32 bg-white overflow-hidden"
    >
      {/* Background Elements */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-0 left-0 w-96 h-96 bg-gradient-to-br from-primary/5 to-transparent rounded-full blur-3xl" />
        <div className="absolute bottom-0 right-0 w-96 h-96 bg-gradient-to-tl from-secondary/5 to-transparent rounded-full blur-3xl" />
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
            Why Choose Us
          </span>
          <h2 className="heading-2 text-text mb-6">
            The <span className="gradient-text">Devdoon</span> Difference
          </h2>
          <p className="body-large text-text-light">
            We go the extra mile to ensure every drop of milk meets our
            uncompromising standards of quality, freshness, and purity.
          </p>
        </motion.div>

        {/* Features Grid */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate={isInView ? "visible" : "hidden"}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8"
        >
          {features.map((feature, index) => (
            <motion.div
              key={feature.title}
              variants={itemVariants}
              whileHover={{ y: -8, transition: { duration: 0.3 } }}
              className="group relative"
            >
              <div className="relative p-8 rounded-3xl bg-white border border-gray-100 shadow-lg shadow-gray-100/50 transition-all duration-500 group-hover:shadow-2xl group-hover:shadow-primary/10 overflow-hidden h-full">
                {/* Background Gradient on Hover */}
                <div className={`absolute inset-0 bg-gradient-to-br ${feature.color} opacity-0 group-hover:opacity-5 transition-opacity duration-500`} />

                {/* Icon */}
                <div className={`relative w-16 h-16 mb-6 rounded-2xl ${feature.bgColor} flex items-center justify-center transition-all duration-500 group-hover:scale-110 group-hover:shadow-lg`}>
                  <feature.icon className="w-8 h-8 text-primary transition-colors duration-300" />
                  <div className="absolute inset-0 rounded-2xl bg-primary/10 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                </div>

                {/* Content */}
                <h3 className="heading-3 text-text mb-3 group-hover:text-primary transition-colors duration-300">
                  {feature.title}
                </h3>
                <p className="text-text-light leading-relaxed">
                  {feature.description}
                </p>

                {/* Hover Arrow */}
                <div className="absolute bottom-8 right-8 w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center opacity-0 group-hover:opacity-100 transform translate-y-4 group-hover:translate-y-0 transition-all duration-300">
                  <svg className="w-5 h-5 text-primary" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                  </svg>
                </div>
              </div>
            </motion.div>
          ))}
        </motion.div>

        {/* Bottom CTA */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, delay: 0.8, ease: [0.22, 1, 0.36, 1] }}
          className="mt-16 lg:mt-20 text-center"
        >
          <div className="inline-flex flex-col sm:flex-row items-center gap-4 p-6 lg:p-8 rounded-3xl bg-gradient-to-r from-primary/5 to-secondary/5 border border-primary/10">
            <div className="text-center sm:text-left">
              <h3 className="text-xl font-bold text-text mb-1">
                Experience the Devdoon difference
              </h3>
              <p className="text-text-light">
                Join thousands of happy customers who trust us daily
              </p>
            </div>
            <button
              onClick={() => {
                const element = document.querySelector('#contact');
                if (element) element.scrollIntoView({ behavior: 'smooth' });
              }}
              className="btn-primary whitespace-nowrap"
            >
              Get Started
            </button>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
