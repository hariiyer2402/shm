import React from 'react';
import { motion } from 'framer-motion';
import { Hammer, Zap, Trophy, Heart } from 'lucide-react';

const About: React.FC = () => {
  const fadeInUp = {
    initial: { opacity: 0, y: 60 },
    animate: { opacity: 1, y: 0 },
    transition: { duration: 0.8 }
  };

  const staggerContainer = {
    animate: {
      transition: {
        staggerChildren: 0.3
      }
    }
  };

  return (
    <div className="overflow-hidden">
      {/* Hero Section */}
      <section 
        className="h-screen flex items-center justify-center relative bg-fixed bg-cover bg-center"
        style={{
          backgroundImage: 'url(https://images.pexels.com/photos/1108572/pexels-photo-1108572.jpeg?auto=compress&cs=tinysrgb&w=1600)'
        }}
      >
        <div className="absolute inset-0 hero-overlay"></div>
        <motion.div 
          className="relative z-10 text-center px-6 max-w-5xl"
          initial={{ opacity: 0, y: 100 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1.2 }}
        >
          <h1 className="text-5xl md:text-7xl font-playfair font-bold text-white mb-8 hero-text">
            OUR <span className="text-slate-300">LEGACY</span>
          </h1>
          <p className="text-xl text-slate-200 leading-relaxed max-w-4xl mx-auto">
            Three generations of metalworking mastery, creating timeless pieces that define luxury spaces 
            worldwide with unparalleled craftsmanship and artistic vision
          </p>
        </motion.div>
      </section>

      {/* Story Section */}
      <section className="py-24 section-bg">
        <div className="container mx-auto px-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
              className="relative"
            >
              <img 
                src="https://images.pexels.com/photos/1571588/pexels-photo-1571588.jpeg?auto=compress&cs=tinysrgb&w=800"
                alt="Master Craftsman"
                className="w-full h-96 object-cover rounded-2xl hover:scale-105 transition-all duration-700 premium-shadow"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-slate-600/20 to-transparent rounded-2xl"></div>
            </motion.div>

            <motion.div
              variants={staggerContainer}
              initial="initial"
              whileInView="animate"
              viewport={{ once: true }}
            >
              <motion.h2 
                variants={fadeInUp}
                className="text-3xl md:text-4xl font-playfair font-bold mb-8 text-elegant"
              >
                FORGED IN <span className="text-gradient">TRADITION</span>
              </motion.h2>
              <motion.p 
                variants={fadeInUp}
                className="text-lg text-elegant-light mb-6 leading-relaxed"
              >
                Founded in 1952 by master craftsman Alessandro Ferrero, Shapingmetals began as a small workshop 
                in the heart of Milan's artisan district. What started as a family passion for metalworking 
                has evolved into one of the world's most prestigious metal art studios.
              </motion.p>
              <motion.p 
                variants={fadeInUp}
                className="text-lg text-elegant-light leading-relaxed"
              >
                Today, we honor our heritage while embracing innovation, creating bespoke pieces that bridge 
                classical techniques with contemporary design sensibilities. Each creation tells a story of 
                dedication, artistry, and the timeless beauty of shaped metal.
              </motion.p>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Values Section */}
      <section className="py-24 dark-section-bg">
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
              className="text-3xl md:text-4xl font-playfair font-bold mb-8 text-white"
            >
              OUR <span className="text-slate-300">PRINCIPLES</span>
            </motion.h2>
            <motion.p 
              variants={fadeInUp}
              className="text-lg text-slate-300 max-w-4xl mx-auto leading-relaxed"
            >
              Every piece we create is guided by unwavering principles that have shaped our legacy for over seven decades, 
              ensuring excellence in every detail.
            </motion.p>
          </motion.div>

          <motion.div 
            variants={staggerContainer}
            initial="initial"
            whileInView="animate"
            viewport={{ once: true }}
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8"
          >
            {[
              {
                icon: Hammer,
                title: "Master Craftsmanship",
                description: "Time-honored techniques passed down through generations of skilled artisans"
              },
              {
                icon: Zap,
                title: "Innovation",
                description: "Pushing boundaries with cutting-edge technology and creative vision"
              },
              {
                icon: Trophy,
                title: "Excellence",
                description: "Uncompromising quality in every detail, from concept to completion"
              },
              {
                icon: Heart,
                title: "Passion",
                description: "Deep love for the craft that drives us to create extraordinary art"
              }
            ].map((value, index) => (
              <motion.div
                key={index}
                variants={fadeInUp}
                className="text-center group modern-card p-8 hover-lift"
              >
                <div className="w-16 h-16 mx-auto mb-6 feature-icon rounded-2xl flex items-center justify-center group-hover:scale-110 transition-all duration-500">
                  <value.icon className="text-slate-600" size={28} />
                </div>
                <h3 className="text-lg font-playfair font-bold mb-4 text-slate-700">{value.title}</h3>
                <p className="text-slate-600 leading-relaxed text-sm">{value.description}</p>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Process Section */}
      <section className="py-24 premium-gradient">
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
              className="text-3xl md:text-4xl font-playfair font-bold mb-8 text-elegant"
            >
              FROM VISION TO <span className="text-gradient">MASTERPIECE</span>
            </motion.h2>
            <motion.p 
              variants={fadeInUp}
              className="text-lg text-elegant-light max-w-4xl mx-auto leading-relaxed"
            >
              Our meticulous process ensures every project exceeds expectations, from initial consultation to final installation.
            </motion.p>
          </motion.div>

          <motion.div 
            variants={staggerContainer}
            initial="initial"
            whileInView="animate"
            viewport={{ once: true }}
            className="grid grid-cols-1 md:grid-cols-3 gap-12"
          >
            {[
              {
                step: "01",
                title: "Consultation",
                description: "We begin with an in-depth discussion of your vision, space, and requirements to understand your unique needs"
              },
              {
                step: "02",
                title: "Design & Prototyping",
                description: "Our artists create detailed designs and scale models for your approval, ensuring perfect alignment with your vision"
              },
              {
                step: "03",
                title: "Masterful Execution",
                description: "Our skilled craftsmen bring the design to life with precision, artistry, and attention to every detail"
              }
            ].map((process, index) => (
              <motion.div
                key={index}
                variants={fadeInUp}
                className="text-center relative luxury-card p-8 rounded-2xl"
              >
                <div className="text-4xl font-playfair font-bold text-slate-400/30 mb-4">{process.step}</div>
                <h3 className="text-xl font-playfair font-bold mb-6 text-elegant">{process.title}</h3>
                <p className="text-elegant-light leading-relaxed">{process.description}</p>
                {index < 2 && (
                  <div className="hidden md:block absolute top-1/2 -right-6 w-12 h-0.5 bg-slate-400/30"></div>
                )}
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Team Preview */}
      <section 
        className="py-32 bg-fixed bg-cover bg-center relative"
        style={{
          backgroundImage: 'url(https://images.pexels.com/photos/1022644/pexels-photo-1022644.jpeg?auto=compress&cs=tinysrgb&w=1600)'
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
              className="text-3xl md:text-5xl font-playfair font-bold mb-8 text-white hero-text"
            >
              MEET THE <span className="text-slate-300">ARTISANS</span>
            </motion.h2>
            <motion.p 
              variants={fadeInUp}
              className="text-lg text-slate-200 mb-12 max-w-4xl mx-auto leading-relaxed"
            >
              Our team of master craftsmen, designers, and engineers work in perfect harmony 
              to transform your vision into extraordinary works of art that stand the test of time.
            </motion.p>
            <motion.div 
              variants={fadeInUp}
              className="luxury-card p-8 max-w-2xl mx-auto rounded-2xl"
            >
              <blockquote className="text-lg text-elegant italic mb-4">
                "Every piece tells a story, and every story deserves to be told beautifully through the language of metal and artistry."
              </blockquote>
              <div className="text-elegant-light font-semibold">- Marco Ferrero, Master Craftsman</div>
            </motion.div>
          </motion.div>
        </div>
      </section>
    </div>
  );
};

export default About;