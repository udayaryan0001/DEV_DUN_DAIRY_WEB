import { useRef, useState } from 'react';
import { motion, useInView, AnimatePresence } from 'framer-motion';
import { ArrowRight, ShoppingCart, Heart, Star, X } from 'lucide-react';

const products = [
  {
    id: 1,
    name: 'Fresh Full Cream Milk',
    shortName: 'Fresh Milk',
    description: 'Rich, creamy full cream milk perfect for your daily needs. High in calcium and essential nutrients.',
    price: '₹65',
    unit: 'per liter',
    rating: 4.9,
    reviews: 2847,
    badge: 'Bestseller',
    color: 'from-blue-400 to-blue-600',
    bgColor: 'bg-blue-50',
    features: ['High Calcium', 'Rich in Vitamins', 'No Preservatives'],
    nutritionalInfo: {
      calories: '66 kcal',
      protein: '3.4g',
      fat: '3.7g',
      calcium: '120mg'
    }
  },
  {
    id: 2,
    name: 'Premium Curd (Dahi)',
    shortName: 'Fresh Curd',
    description: 'Thick, creamy curd made from the freshest milk. Perfect for meals or as a healthy snack.',
    price: '₹45',
    unit: 'per 400g',
    rating: 4.8,
    reviews: 1956,
    badge: 'Popular',
    color: 'from-yellow-400 to-amber-600',
    bgColor: 'bg-amber-50',
    features: ['Probiotic Rich', 'Thick Texture', 'Natural Taste'],
    nutritionalInfo: {
      calories: '59 kcal',
      protein: '3.5g',
      fat: '3g',
      calcium: '110mg'
    }
  },
  {
    id: 3,
    name: 'Fresh Paneer',
    shortName: 'Fresh Paneer',
    description: 'Soft, creamy paneer made from fresh milk. Ideal for curries, snacks, and desserts.',
    price: '₹320',
    unit: 'per kg',
    rating: 4.9,
    reviews: 3241,
    badge: 'Premium',
    color: 'from-emerald-400 to-emerald-600',
    bgColor: 'bg-emerald-50',
    features: ['Soft Texture', 'High Protein', 'Fresh Daily'],
    nutritionalInfo: {
      calories: '265 kcal',
      protein: '18g',
      fat: '20g',
      calcium: '480mg'
    }
  },
  {
    id: 4,
    name: 'Pure Desi Ghee',
    shortName: 'Pure Ghee',
    description: 'Traditional ghee made from pure cow milk. Rich aroma and authentic taste for your cooking.',
    price: '₹650',
    unit: 'per liter',
    rating: 4.8,
    reviews: 1567,
    badge: 'Traditional',
    color: 'from-amber-400 to-yellow-600',
    bgColor: 'bg-yellow-50',
    features: ['Pure & Natural', 'Rich Aroma', 'Traditional Method'],
    nutritionalInfo: {
      calories: '900 kcal',
      protein: '0g',
      fat: '100g',
      calcium: '0mg'
    }
  },
  {
    id: 5,
    name: 'Fresh White Butter',
    shortName: 'Fresh Butter',
    description: 'Creamy, fresh butter perfect for spreading on bread or cooking delicious meals.',
    price: '₹240',
    unit: 'per 500g',
    rating: 4.7,
    reviews: 1289,
    badge: 'Creamy',
    color: 'from-yellow-300 to-amber-500',
    bgColor: 'bg-amber-50/50',
    features: ['Creamy Texture', 'Rich Taste', 'Fresh Daily'],
    nutritionalInfo: {
      calories: '717 kcal',
      protein: '0.9g',
      fat: '81g',
      calcium: '24mg'
    }
  },
  {
    id: 6,
    name: 'Sweet Lassi',
    shortName: 'Sweet Lassi',
    description: 'Refreshing sweet lassi made from fresh curd. Perfect for hot summer days.',
    price: '₹35',
    unit: 'per glass',
    rating: 4.8,
    reviews: 2156,
    badge: 'Refreshing',
    color: 'from-pink-400 to-rose-600',
    bgColor: 'bg-rose-50',
    features: ['Refreshing', 'Natural Sweetness', 'Cooling Effect'],
    nutritionalInfo: {
      calories: '150 kcal',
      protein: '5g',
      fat: '5g',
      calcium: '150mg'
    }
  }
];

export default function Products() {
  const sectionRef = useRef(null);
  const isInView = useInView(sectionRef, { once: true, margin: "-100px" });
  const [selectedProduct, setSelectedProduct] = useState(null);
  const [likedProducts, setLikedProducts] = useState(new Set());

  const toggleLike = (e, productId) => {
    e.stopPropagation();
    setLikedProducts(prev => {
      const newSet = new Set(prev);
      if (newSet.has(productId)) {
        newSet.delete(productId);
      } else {
        newSet.add(productId);
      }
      return newSet;
    });
  };

  return (
    <section
      id="products"
      ref={sectionRef}
      className="relative py-20 lg:py-32 bg-gradient-to-b from-white via-accent/30 to-white overflow-hidden"
    >
      {/* Background Decorations */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-20 left-10 w-72 h-72 bg-primary/5 rounded-full blur-3xl" />
        <div className="absolute bottom-20 right-10 w-96 h-96 bg-secondary/5 rounded-full blur-3xl" />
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
            Our Products
          </span>
          <h2 className="heading-2 text-text mb-6">
            Premium Dairy <span className="gradient-text">Products</span>
          </h2>
          <p className="body-large text-text-light">
            From fresh milk to creamy paneer, discover our range of premium dairy
            products crafted with care for your family.
          </p>
        </motion.div>

        {/* Products Grid */}
        <motion.div
          initial="hidden"
          animate={isInView ? "visible" : "hidden"}
          variants={{
            hidden: { opacity: 0 },
            visible: {
              opacity: 1,
              transition: { staggerChildren: 0.1 }
            }
          }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8"
        >
          {products.map((product, index) => (
            <motion.div
              key={product.id}
              variants={{
                hidden: { opacity: 0, y: 30 },
                visible: { opacity: 1, y: 0 }
              }}
              whileHover={{ y: -8 }}
              onClick={() => setSelectedProduct(product)}
              className="group relative cursor-pointer"
            >
              <div className="relative bg-white rounded-3xl overflow-hidden shadow-lg shadow-gray-100/50 transition-all duration-500 group-hover:shadow-2xl group-hover:shadow-primary/10 h-full">
                {/* Image Container */}
                <div className={`relative h-56 overflow-hidden ${product.bgColor}`}>
                  {/* Background Pattern */}
                  <div className="absolute inset-0 opacity-30">
                    <svg className="w-full h-full" viewBox="0 0 100 100" preserveAspectRatio="none">
                      <defs>
                        <pattern id={`grid-${product.id}`} width="10" height="10" patternUnits="userSpaceOnUse">
                          <circle cx="1" cy="1" r="1" fill="currentColor" className="text-primary/20" />
                        </pattern>
                      </defs>
                      <rect width="100" height="100" fill={`url(#grid-${product.id})`} />
                    </svg>
                  </div>

                  {/* Product Illustration */}
                  <div className="absolute inset-0 flex items-center justify-center">
                    <motion.div
                      whileHover={{ scale: 1.1, rotate: 5 }}
                      transition={{ duration: 0.3 }}
                      className="relative"
                    >
                      {/* Product Icon Circle */}
                      <div className={`w-32 h-32 rounded-full bg-gradient-to-br ${product.color} shadow-xl flex items-center justify-center`}>
                        <product.icon className="w-16 h-16 text-white" />
                      </div>
                      
                      {/* Decorative Ring */}
                      <div className="absolute inset-0 rounded-full border-4 border-white/30 scale-125" />
                    </motion.div>
                  </div>

                  {/* Badge */}
                  {product.badge && (
                    <div className="absolute top-4 left-4">
                      <span className={`inline-flex items-center px-3 py-1 rounded-full text-xs font-semibold bg-gradient-to-r ${product.color} text-white shadow-lg`}>
                        {product.badge}
                      </span>
                    </div>
                  )}

                  {/* Like Button */}
                  <button
                    onClick={(e) => toggleLike(e, product.id)}
                    className="absolute top-4 right-4 w-10 h-10 rounded-full bg-white/90 backdrop-blur-sm shadow-md flex items-center justify-center transition-all duration-300 hover:shadow-lg hover:scale-110"
                  >
                    <Heart
                      className={`w-5 h-5 transition-colors duration-300 ${
                        likedProducts.has(product.id)
                          ? 'fill-rose-500 text-rose-500'
                          : 'text-gray-400'
                      }`}
                    />
                  </button>
                </div>

                {/* Content */}
                <div className="p-6">
                  <div className="flex items-start justify-between mb-2">
                    <h3 className="text-lg font-bold text-text group-hover:text-primary transition-colors duration-300">
                      {product.name}
                    </h3>
                  </div>
                  
                  <p className="text-sm text-text-light line-clamp-2 mb-4">
                    {product.description}
                  </p>

                  <div className="flex items-center justify-between">
                    <div>
                      <span className="text-2xl font-bold text-primary">{product.price}</span>
                      <span className="text-sm text-text-light ml-1">{product.unit}</span>
                    </div>
                    
                    <div className="flex items-center gap-1">
                      <Star className="w-4 h-4 fill-amber-400 text-amber-400" />
                      <span className="text-sm font-semibold text-text">{product.rating}</span>
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </motion.div>

        {/* View All Button */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.8 }}
          className="mt-12 lg:mt-16 text-center"
        >
          <button className="btn-primary inline-flex items-center gap-2 group">
            View All Products
            <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
          </button>
        </motion.div>
      </div>

      {/* Product Detail Modal */}
      <AnimatePresence>
        {selectedProduct && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelectedProduct(null)}
            className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-sm"
          >
            <motion.div
              initial={{ scale: 0.9, opacity: 0, y: 20 }}
              animate={{ scale: 1, opacity: 1, y: 0 }}
              exit={{ scale: 0.9, opacity: 0, y: 20 }}
              onClick={(e) => e.stopPropagation()}
              className="relative w-full max-w-2xl max-h-[90vh] overflow-y-auto bg-white rounded-3xl shadow-2xl"
            >
              {/* Close Button */}
              <button
                onClick={() => setSelectedProduct(null)}
                className="absolute top-4 right-4 z-10 w-10 h-10 rounded-full bg-white/90 backdrop-blur-sm shadow-md flex items-center justify-center transition-all duration-300 hover:shadow-lg hover:scale-110"
              >
                <X className="w-5 h-5 text-gray-500" />
              </button>

              {/* Modal Content */}
              <div className={`h-64 ${selectedProduct.bgColor} flex items-center justify-center relative overflow-hidden`}>
                <div className={`w-40 h-40 rounded-full bg-gradient-to-br ${selectedProduct.color} shadow-2xl flex items-center justify-center`}>
                  <selectedProduct.icon className="w-20 h-20 text-white" />
                </div>
                {selectedProduct.badge && (
                  <span className={`absolute top-4 left-4 inline-flex items-center px-3 py-1 rounded-full text-xs font-semibold bg-gradient-to-r ${selectedProduct.color} text-white shadow-lg`}>
                    {selectedProduct.badge}
                  </span>
                )}
              </div>

              <div className="p-8">
                <div className="flex items-start justify-between mb-4">
                  <div>
                    <h2 className="text-2xl font-bold text-text mb-1">{selectedProduct.name}</h2>
                    <p className="text-text-light">{selectedProduct.description}</p>
                  </div>
                  <div className="text-right">
                    <span className="text-3xl font-bold text-primary">{selectedProduct.price}</span>
                    <span className="text-sm text-text-light ml-1">{selectedProduct.unit}</span>
                  </div>
                </div>

                {/* Features */}
                <div className="flex flex-wrap gap-2 mb-6">
                  {selectedProduct.features.map((feature) => (
                    <span key={feature} className="px-3 py-1 rounded-full bg-primary/10 text-primary text-sm font-medium">
                      {feature}
                    </span>
                  ))}
                </div>

                {/* Rating */}
                <div className="flex items-center gap-2 mb-6">
                  <div className="flex items-center gap-1">
                    {[...Array(5)].map((_, i) => (
                      <Star key={i} className={`w-5 h-5 ${i < Math.floor(selectedProduct.rating) ? 'fill-amber-400 text-amber-400' : 'text-gray-300'}`} />
                    ))}
                  </div>
                  <span className="font-semibold text-text">{selectedProduct.rating}</span>
                  <span className="text-text-light">({selectedProduct.reviews} reviews)</span>
                </div>

                {/* Nutritional Info */}
                <div className="grid grid-cols-4 gap-4 mb-6 p-4 bg-gray-50 rounded-2xl">
                  {Object.entries(selectedProduct.nutritionalInfo).map(([key, value]) => (
                    <div key={key} className="text-center">
                      <div className="text-lg font-bold text-primary">{value}</div>
                      <div className="text-xs text-text-light capitalize">{key}</div>
                    </div>
                  ))}
                </div>

                {/* CTA Buttons */}
                <div className="flex gap-4">
                  <button className="flex-1 btn-primary flex items-center justify-center gap-2">
                    <ShoppingCart className="w-5 h-5" />
                    Add to Cart
                  </button>
                  <button
                    onClick={(e) => toggleLike(e, selectedProduct.id)}
                    className="w-14 h-14 rounded-full border-2 border-gray-200 flex items-center justify-center transition-all duration-300 hover:border-primary hover:shadow-lg"
                  >
                    <Heart
                      className={`w-6 h-6 transition-colors duration-300 ${
                        likedProducts.has(selectedProduct.id)
                          ? 'fill-rose-500 text-rose-500'
                          : 'text-gray-400'
                      }`}
                    />
                  </button>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
