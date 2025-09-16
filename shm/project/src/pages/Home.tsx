import React from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, Star, Award, Users, Sparkles, Crown, Gem } from 'lucide-react';
import { Link } from 'react-router-dom';

const Home: React.FC = () => {
  const [mousePosition, setMousePosition] = React.useState({ x: 0, y: 0 });

  React.useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      setMousePosition({ x: e.clientX, y: e.clientY });
    };
    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, []);

  const fadeInUp = {
    initial: { opacity: 0, y: 60 },
    animate: { opacity: 1, y: 0 },
    transition: { duration: 0.8 }
  };

  const staggerContainer = {
    animate: {
      transition: {
        staggerChildren: 0.2
      }
    }
  };

  return (
    <div className="overflow-hidden">
      {/* Hero Section */}
      <section className="relative h-screen flex items-center justify-center overflow-hidden">
        {/* Animated Background */}
        <div 
          className="absolute inset-0 bg-cover bg-center bg-fixed parallax-bg"
          style={{
            backgroundImage: 'url(https://images.pexels.com/photos/1022644/pexels-photo-1022644.jpeg?auto=compress&cs=tinysrgb&w=1600)',
            transform: `translateY(${mousePosition.y * 0.02}px) translateX(${mousePosition.x * 0.02}px)`
          }}
        >
          <div className="absolute inset-0 hero-overlay"></div>
        </div>
        
        {/* Floating Elements */}
        <div className="absolute inset-0 pointer-events-none">
          <motion.div
            className="absolute top-1/4 left-1/4 w-3 h-3 bg-slate-400/40 rounded-full floating-element"
            animate={{ 
              x: [0, 30, 0],
              y: [0, -20, 0],
              opacity: [0.4, 0.8, 0.4]
            }}
            transition={{ duration: 4, repeat: Infinity }}
          />
          <motion.div
            className="absolute top-3/4 right-1/3 w-2 h-2 bg-slate-500/50 rounded-full floating-element"
            animate={{ 
              x: [0, -25, 0],
              y: [0, 15, 0],
              opacity: [0.5, 0.9, 0.5]
            }}
            transition={{ duration: 5, repeat: Infinity, delay: 1 }}
          />
          <motion.div
            className="absolute top-1/2 right-1/4 w-4 h-4 bg-slate-300/30 rounded-full floating-element"
            animate={{ 
              x: [0, 20, 0],
              y: [0, -30, 0],
              opacity: [0.3, 0.7, 0.3]
            }}
            transition={{ duration: 6, repeat: Infinity, delay: 2 }}
          />
        </div>

        <motion.div 
          className="relative z-10 text-center px-6 max-w-5xl"
          initial={{ opacity: 0, y: 100 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1.2 }}
        >
          <motion.h1 
            className="text-4xl md:text-6xl lg:text-7xl font-playfair font-bold mb-8 leading-tight hero-text"
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3, duration: 0.8 }}
          >
            <span className="text-white text-shimmer">CRAFTING</span>
            <br />
            <span className="text-gradient">METAL ARTISTRY</span>
          </motion.h1>
          
          <motion.p 
            className="text-lg md:text-xl text-slate-200 mb-12 leading-relaxed font-light max-w-3xl mx-auto"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.6, duration: 0.8 }}
          >
            Transforming raw metal into extraordinary works of art that define luxury spaces with timeless elegance and sophisticated craftsmanship
          </motion.p>
          
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.9, duration: 0.8 }}
            className="flex flex-col sm:flex-row gap-6 justify-center items-center"
          >
            <motion.div
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              <Link 
                to="/gallery"
                className="inline-flex items-center premium-button text-white px-10 py-4 font-semibold text-base tracking-wider rounded-lg"
              >
                EXPLORE GALLERY
                <ArrowRight className="ml-3" size={20} />
              </Link>
            </motion.div>
            <motion.div
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              <Link 
                to="/about"
                className="inline-flex items-center border-2 border-slate-300 hover:bg-slate-300 hover:text-slate-800 text-slate-300 px-10 py-4 font-semibold tracking-wider rounded-lg transition-all duration-300"
              >
                OUR STORY
              </Link>
            </motion.div>
          </motion.div>
        </motion.div>

        {/* Scroll Indicator */}
        <motion.div 
          className="absolute bottom-12 left-1/2 transform -translate-x-1/2"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.5 }}
        >
          <div className="flex flex-col items-center">
            <div className="scroll-indicator mb-3"></div>
            <p className="text-slate-300 text-xs uppercase tracking-wider font-medium">Scroll to Explore</p>
          </div>
        </motion.div>
      </section>

      {/* Features Section */}
      <section className="py-24 section-bg relative overflow-hidden">
        {/* Background Pattern */}
        <div className="absolute inset-0 opacity-5">
          <div className="absolute inset-0" style={{
            backgroundImage: `radial-gradient(circle at 25% 25%, #64748b 1px, transparent 1px)`,
            backgroundSize: '50px 50px'
          }}></div>
        </div>

        <div className="container mx-auto px-6">
          <motion.div
            variants={staggerContainer}
            initial="initial"
            whileInView="animate"
            viewport={{ once: true }}
            className="text-center mb-20"
          >
            <motion.h2 
              variants={fadeInUp}
              className="text-3xl md:text-5xl font-playfair font-bold mb-8 text-elegant"
            >
              UNCOMPROMISING <span className="text-gradient">EXCELLENCE</span>
            </motion.h2>
            <motion.p 
              variants={fadeInUp}
              className="text-lg text-elegant-light max-w-4xl mx-auto leading-relaxed font-light"
            >
              Every piece is meticulously crafted using premium materials and time-honored techniques, 
              delivering heirloom-quality art that transcends generations and defines luxury spaces.
            </motion.p>
          </motion.div>

          <motion.div 
            variants={staggerContainer}
            initial="initial"
            whileInView="animate"
            viewport={{ once: true }}
            className="grid grid-cols-1 md:grid-cols-3 gap-10"
          >
            {[
              {
                icon: Crown,
                title: "Premium Materials",
                description: "Only the finest metals and alloys, sourced from trusted suppliers worldwide for exceptional quality",
                gradient: "from-slate-500/20 to-slate-600/20"
              },
              {
                icon: Gem,
                title: "Master Craftsmanship",
                description: "Decades of experience in metalworking artistry and precision engineering by skilled artisans",
                gradient: "from-slate-400/20 to-slate-500/20"
              },
              {
                icon: Sparkles,
                title: "Bespoke Design",
                description: "Custom creations tailored to your vision and architectural requirements with artistic flair",
                gradient: "from-slate-600/20 to-slate-400/20"
              }
            ].map((feature, index) => (
              <motion.div
                key={index}
                variants={fadeInUp}
                className="text-center group luxury-card p-10 hover-lift rounded-2xl"
              >
                <div className={`w-20 h-20 mx-auto mb-8 bg-gradient-to-br ${feature.gradient} rounded-2xl flex items-center justify-center group-hover:scale-110 transition-all duration-500 feature-icon`}>
                  <feature.icon className="text-slate-600" size={32} />
                </div>
                <h3 className="text-xl font-playfair font-bold mb-6 text-elegant">{feature.title}</h3>
                <p className="text-elegant-light leading-relaxed font-light">{feature.description}</p>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Showcase Section */}
      <section className="py-24 dark-section-bg relative overflow-hidden">
        <div className="container mx-auto px-6">
          <motion.div
            variants={staggerContainer}
            initial="initial"
            whileInView="animate"
            viewport={{ once: true }}
            className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center"
          >
            <motion.div variants={fadeInUp}>
              <h2 className="text-3xl md:text-5xl font-playfair font-bold mb-8 text-white leading-tight">
                WHERE ART MEETS <span className="text-slate-300">ARCHITECTURE</span>
              </h2>
              <p className="text-lg text-slate-300 mb-10 leading-relaxed font-light">
                Our creations serve as focal points that define spaces, whether it's a grand entrance sculpture, 
                intricate wall installations, or custom furniture pieces that blend form with function in perfect harmony.
              </p>
              <motion.div
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                <Link 
                  to="/about"
                  className="inline-flex items-center border-2 border-slate-400 hover:bg-slate-400 hover:text-slate-800 text-slate-400 px-8 py-4 font-semibold tracking-wider transition-all duration-300 rounded-lg"
                >
                  OUR STORY
                  <ArrowRight className="ml-3" size={20} />
                </Link>
              </motion.div>
            </motion.div>

            <motion.div 
              variants={fadeInUp}
              className="relative group image-reveal"
            >
              <img 
                src="https://images.pexels.com/photos/1571588/pexels-photo-1571588.jpeg?auto=compress&cs=tinysrgb&w=800"
                alt="Luxury Metal Art"
                className="w-full h-[500px] object-cover rounded-2xl group-hover:scale-105 transition-all duration-700 premium-shadow"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-slate-600/30 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-700 rounded-2xl"></div>
              <div className="absolute top-6 right-6 w-16 h-16 bg-slate-400/20 backdrop-blur-sm rounded-full flex items-center justify-center opacity-0 group-hover:opacity-100 transition-all duration-500 transform scale-0 group-hover:scale-100">
                <Sparkles className="text-slate-300" size={24} />
              </div>
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-20 premium-gradient">
        <div className="container mx-auto px-6">
          <motion.div
            variants={staggerContainer}
            initial="initial"
            whileInView="animate"
            viewport={{ once: true }}
            className="grid grid-cols-2 md:grid-cols-4 gap-8"
          >
            {[
              { number: "500+", label: "Masterpieces Created" },
              { number: "25+", label: "Years of Excellence" },
              { number: "200+", label: "Satisfied Clients" },
              { number: "50+", label: "Awards Won" }
            ].map((stat, index) => (
              <motion.div
                key={index}
                variants={fadeInUp}
                className="text-center"
              >
                <div className="text-3xl md:text-4xl font-playfair font-bold text-slate-700 mb-2">{stat.number}</div>
                <div className="text-slate-600 font-medium">{stat.label}</div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* CTA Section */}
      <section 
        className="py-32 bg-fixed bg-cover bg-center relative overflow-hidden"
        style={{
          backgroundImage: 'url(https://images.pexels.com/photos/1108572/pexels-photo-1108572.jpeg?auto=compress&cs=tinysrgb&w=1600)'
        }}
      >
        <div className="absolute inset-0 hero-overlay"></div>
        <div className="relative z-10 container mx-auto px-6 text-center">
          <motion.div
            variants={staggerContainer}
            initial="initial"
            whileInView="animate"
            viewport={{ once: true }}
          >
            <motion.h2 
              variants={fadeInUp}
              className="text-3xl md:text-5xl font-playfair font-bold mb-10 text-white leading-tight hero-text"
            >
              READY TO CREATE <span className="text-slate-300">SOMETHING EXTRAORDINARY?</span>
            </motion.h2>
            <motion.p 
              variants={fadeInUp}
              className="text-xl text-slate-200 mb-12 max-w-4xl mx-auto leading-relaxed font-light"
            >
              Let us bring your vision to life with our unparalleled craftsmanship and artistic expertise. 
              Transform your space with bespoke metal artistry.
            </motion.p>
            <motion.div 
              variants={fadeInUp}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              <Link 
                to="/contact"
                className="inline-flex items-center premium-button text-white px-12 py-5 text-lg font-semibold tracking-wider transition-all duration-300 rounded-lg"
              >
                START YOUR PROJECT
                <ArrowRight className="ml-3" size={22} />
              </Link>
            </motion.div>
          </motion.div>
        </div>
      </section>
    </div>
  );
};

export default Home;