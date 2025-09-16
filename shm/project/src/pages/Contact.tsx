import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { MapPin, Phone, Mail, Clock, Send, CheckCircle } from 'lucide-react';

const Contact: React.FC = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    project: '',
    budget: '',
    message: ''
  });
  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitted(true);
    setTimeout(() => setIsSubmitted(false), 3000);
  };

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
      <section 
        className="h-96 flex items-center justify-center relative bg-fixed bg-cover bg-center"
        style={{
          backgroundImage: 'url(https://images.pexels.com/photos/1571588/pexels-photo-1571588.jpeg?auto=compress&cs=tinysrgb&w=1600)'
        }}
      >
        <div className="absolute inset-0 hero-overlay"></div>
        <motion.div 
          className="relative z-10 text-center px-6"
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1 }}
        >
          <h1 className="text-4xl md:text-6xl font-playfair font-bold text-white mb-6 hero-text">
            GET IN <span className="text-slate-300">TOUCH</span>
          </h1>
          <p className="text-lg text-slate-200 max-w-2xl mx-auto leading-relaxed">
            Let's create something extraordinary together. Share your vision and we'll bring it to life with our expertise.
          </p>
        </motion.div>
      </section>

      {/* Contact Form & Info */}
      <section className="py-24 section-bg">
        <div className="container mx-auto px-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
            {/* Contact Form */}
            <motion.div
              variants={staggerContainer}
              initial="initial"
              whileInView="animate"
              viewport={{ once: true }}
            >
              <motion.h2 
                variants={fadeInUp}
                className="text-3xl font-playfair font-bold mb-8 text-elegant"
              >
                START YOUR <span className="text-gradient">PROJECT</span>
              </motion.h2>
              
              <div className="contact-form p-8">
                <form onSubmit={handleSubmit} className="space-y-6">
                  <motion.div variants={fadeInUp} className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div>
                      <label htmlFor="name" className="block text-slate-700 mb-3 font-semibold">
                        Full Name *
                      </label>
                      <input
                        type="text"
                        id="name"
                        name="name"
                        value={formData.name}
                        onChange={handleChange}
                        required
                        className="w-full px-4 py-3 elegant-input text-slate-700 placeholder-slate-400"
                        placeholder="Enter your full name"
                      />
                    </div>
                    <div>
                      <label htmlFor="email" className="block text-slate-700 mb-3 font-semibold">
                        Email Address *
                      </label>
                      <input
                        type="email"
                        id="email"
                        name="email"
                        value={formData.email}
                        onChange={handleChange}
                        required
                        className="w-full px-4 py-3 elegant-input text-slate-700 placeholder-slate-400"
                        placeholder="Enter your email"
                      />
                    </div>
                  </motion.div>

                  <motion.div variants={fadeInUp} className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div>
                      <label htmlFor="phone" className="block text-slate-700 mb-3 font-semibold">
                        Phone Number
                      </label>
                      <input
                        type="tel"
                        id="phone"
                        name="phone"
                        value={formData.phone}
                        onChange={handleChange}
                        className="w-full px-4 py-3 elegant-input text-slate-700 placeholder-slate-400"
                        placeholder="Enter your phone number"
                      />
                    </div>
                    <div>
                      <label htmlFor="project" className="block text-slate-700 mb-3 font-semibold">
                        Project Type
                      </label>
                      <select
                        id="project"
                        name="project"
                        value={formData.project}
                        onChange={handleChange}
                        className="w-full px-4 py-3 elegant-select text-slate-700"
                      >
                        <option value="">Select Project Type</option>
                        <option value="sculpture">Custom Sculpture</option>
                        <option value="furniture">Luxury Furniture</option>
                        <option value="installation">Architectural Installation</option>
                        <option value="decorative">Decorative Pieces</option>
                        <option value="consultation">Design Consultation</option>
                      </select>
                    </div>
                  </motion.div>

                  <motion.div variants={fadeInUp}>
                    <label htmlFor="budget" className="block text-slate-700 mb-3 font-semibold">
                      Estimated Budget Range
                    </label>
                    <select
                      id="budget"
                      name="budget"
                      value={formData.budget}
                      onChange={handleChange}
                      className="w-full px-4 py-3 elegant-select text-slate-700"
                    >
                      <option value="">Select Budget Range</option>
                      <option value="10k-25k">$10,000 - $25,000</option>
                      <option value="25k-50k">$25,000 - $50,000</option>
                      <option value="50k-100k">$50,000 - $100,000</option>
                      <option value="100k+">$100,000+</option>
                      <option value="consultation">Consultation First</option>
                    </select>
                  </motion.div>

                  <motion.div variants={fadeInUp}>
                    <label htmlFor="message" className="block text-slate-700 mb-3 font-semibold">
                      Project Details *
                    </label>
                    <textarea
                      id="message"
                      name="message"
                      value={formData.message}
                      onChange={handleChange}
                      required
                      rows={5}
                      className="w-full px-4 py-3 elegant-input text-slate-700 placeholder-slate-400 resize-none"
                      placeholder="Tell us about your vision, space requirements, timeline, and any specific details..."
                    />
                  </motion.div>

                  <motion.div variants={fadeInUp}>
                    <motion.button
                      type="submit"
                      disabled={isSubmitted}
                      whileHover={{ scale: 1.02 }}
                      whileTap={{ scale: 0.98 }}
                      className="w-full premium-button text-white py-4 px-8 font-semibold text-base tracking-wide transition-all duration-300 flex items-center justify-center disabled:opacity-50 rounded-lg"
                    >
                      {isSubmitted ? (
                        <>
                          <CheckCircle className="mr-2" size={20} />
                          MESSAGE SENT
                        </>
                      ) : (
                        <>
                          <Send className="mr-2" size={20} />
                          SEND MESSAGE
                        </>
                      )}
                    </motion.button>
                  </motion.div>
                </form>
              </div>
            </motion.div>

            {/* Contact Information */}
            <motion.div
              variants={staggerContainer}
              initial="initial"
              whileInView="animate"
              viewport={{ once: true }}
              className="lg:pl-12"
            >
              <motion.h3 
                variants={fadeInUp}
                className="text-2xl font-playfair font-bold mb-8 text-elegant"
              >
                LET'S <span className="text-gradient">CONNECT</span>
              </motion.h3>

              <div className="space-y-8">
                <motion.div variants={fadeInUp} className="flex items-start">
                  <div className="w-14 h-14 feature-icon rounded-2xl flex items-center justify-center mr-6 mt-2">
                    <MapPin className="text-slate-600" size={22} />
                  </div>
                  <div>
                    <h4 className="text-lg font-playfair font-semibold text-elegant mb-3">Studio Location</h4>
                    <p className="text-elegant-light leading-relaxed">
                      1245 Artisan Boulevard<br />
                      Milan Design District<br />
                      Milan, Italy 20121
                    </p>
                  </div>
                </motion.div>

                <motion.div variants={fadeInUp} className="flex items-start">
                  <div className="w-14 h-14 feature-icon rounded-2xl flex items-center justify-center mr-6 mt-2">
                    <Phone className="text-slate-600" size={22} />
                  </div>
                  <div>
                    <h4 className="text-lg font-playfair font-semibold text-elegant mb-3">Phone</h4>
                    <p className="text-elegant-light">
                      +39 02 8645 3210<br />
                      <span className="text-sm">International: +1 (555) 123-4567</span>
                    </p>
                  </div>
                </motion.div>

                <motion.div variants={fadeInUp} className="flex items-start">
                  <div className="w-14 h-14 feature-icon rounded-2xl flex items-center justify-center mr-6 mt-2">
                    <Mail className="text-slate-600" size={22} />
                  </div>
                  <div>
                    <h4 className="text-lg font-playfair font-semibold text-elegant mb-3">Email</h4>
                    <p className="text-elegant-light">
                      commissions@shapingmetals.com<br />
                      <span className="text-sm">info@shapingmetals.com</span>
                    </p>
                  </div>
                </motion.div>

                <motion.div variants={fadeInUp} className="flex items-start">
                  <div className="w-14 h-14 feature-icon rounded-2xl flex items-center justify-center mr-6 mt-2">
                    <Clock className="text-slate-600" size={22} />
                  </div>
                  <div>
                    <h4 className="text-lg font-playfair font-semibold text-elegant mb-3">Studio Hours</h4>
                    <p className="text-elegant-light leading-relaxed">
                      Monday - Friday: 9:00 AM - 6:00 PM<br />
                      Saturday: 10:00 AM - 4:00 PM<br />
                      Sunday: By appointment only
                    </p>
                  </div>
                </motion.div>
              </div>

              <motion.div variants={fadeInUp} className="mt-12 luxury-card p-8 rounded-2xl">
                <h4 className="text-lg font-playfair font-bold text-elegant mb-4">Visit Our Studio</h4>
                <p className="text-elegant-light leading-relaxed mb-6">
                  Experience our craftsmanship firsthand. Schedule a private studio tour to see 
                  our artisans at work and discuss your project in person.
                </p>
                <motion.a 
                  href="mailto:visit@shapingmetals.com"
                  whileHover={{ scale: 1.05 }}
                  className="inline-flex items-center text-slate-600 hover:text-slate-700 font-semibold transition-colors elegant-transition"
                >
                  Schedule a Visit
                </motion.a>
              </motion.div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Map Section */}
      <section className="h-96 relative">
        <div 
          className="w-full h-full bg-cover bg-center"
          style={{
            backgroundImage: 'url(https://images.pexels.com/photos/1769586/pexels-photo-1769586.jpeg?auto=compress&cs=tinysrgb&w=1600)'
          }}
        >
          <div className="absolute inset-0 bg-slate-900/50 flex items-center justify-center">
            <div className="text-center text-white luxury-card p-8 rounded-2xl">
              <h3 className="text-2xl font-playfair font-bold mb-3">Find Us in Milan</h3>
              <p className="text-slate-200">In the heart of the design district</p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Contact;