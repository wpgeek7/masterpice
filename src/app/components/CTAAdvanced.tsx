import { motion, useScroll, useTransform } from 'motion/react';
import { useRef } from 'react';
import { Calendar, Mail, Phone, MapPin, Instagram, Facebook } from 'lucide-react';

export function CTAAdvanced() {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
    layoutEffect: false
  });

  const y = useTransform(scrollYProgress, [0, 1], ['20%', '-20%']);

  return (
    <section ref={ref} className="relative py-32 bg-white overflow-hidden" style={{ position: 'relative' }}>
      {/* Parallax Background */}
      <motion.div 
        style={{ y }}
        className="absolute inset-0"
      >
        <div className="absolute inset-0">
          <img
            src="https://images.unsplash.com/photo-1759142235060-3191ee596c81?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxiZWF1dHklMjBzYWxvbiUyMGludGVyaW9yJTIwbHV4dXJ5fGVufDF8fHx8MTc2Nzg1MzA5MHww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
            alt="Luxury studio"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-br from-black/95 via-black/90 to-black/85" />
        </div>
      </motion.div>

      <div className="relative z-10 max-w-7xl mx-auto px-6">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Left Side - CTA */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <span className="inline-block mb-6 text-sm tracking-[0.3em] text-amber-400 uppercase">
              Get Started
            </span>
            
            <h2 className="text-5xl md:text-6xl font-light text-white mb-6">
              Begin Your
              <br />
              <span className="font-bold italic text-white">
                Transformation
              </span>
            </h2>

            <div className="w-20 h-1 bg-[#c9a88a] mb-8" />

            <p className="text-xl text-gray-300 mb-12 leading-relaxed">
              Book your complimentary consultation today and discover how our expert 
              artistry can enhance your natural beauty with perfectly sculpted brows.
            </p>

            <button className="group relative px-10 py-5 bg-gradient-to-r from-amber-500 to-rose-500 text-white overflow-hidden rounded-full hover:shadow-2xl hover:scale-105 transition-all">
              <span className="relative z-10 flex items-center gap-3 text-lg font-semibold">
                <Calendar className="w-5 h-5" />
                Schedule Consultation
              </span>
            </button>
          </motion.div>

          {/* Right Side - Contact Info */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="space-y-8"
          >
            {/* Contact Cards */}
            <div 
              className="border rounded-2xl p-8 transition-all"
              style={{
                backgroundColor: 'rgba(255, 255, 255, 0.05)',
                backdropFilter: 'blur(16px)',
                borderColor: 'rgba(255, 255, 255, 0.1)'
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.backgroundColor = 'rgba(255, 255, 255, 0.1)';
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.backgroundColor = 'rgba(255, 255, 255, 0.05)';
              }}
            >
              <div className="flex items-start gap-4">
                <div className="w-14 h-14 rounded-full bg-gradient-to-br from-amber-400 to-rose-400 flex items-center justify-center flex-shrink-0">
                  <Phone className="w-6 h-6 text-white" />
                </div>
                <div>
                  <p className="text-white/70 text-sm mb-1">Call Us</p>
                  <p className="text-white text-lg font-medium">+1 (555) 123-4567</p>
                </div>
              </div>
            </div>

            <div 
              className="border rounded-2xl p-8 transition-all"
              style={{
                backgroundColor: 'rgba(255, 255, 255, 0.05)',
                backdropFilter: 'blur(16px)',
                borderColor: 'rgba(255, 255, 255, 0.1)'
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.backgroundColor = 'rgba(255, 255, 255, 0.1)';
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.backgroundColor = 'rgba(255, 255, 255, 0.05)';
              }}
            >
              <div className="flex items-start gap-4">
                <div className="w-14 h-14 rounded-full bg-gradient-to-br from-amber-400 to-rose-400 flex items-center justify-center flex-shrink-0">
                  <Mail className="w-6 h-6 text-white" />
                </div>
                <div>
                  <p className="text-white/70 text-sm mb-1">Email</p>
                  <p className="text-white text-lg font-medium">hello@beauty.com</p>
                </div>
              </div>
            </div>

            <div 
              className="border rounded-2xl p-8 transition-all"
              style={{
                backgroundColor: 'rgba(255, 255, 255, 0.05)',
                backdropFilter: 'blur(16px)',
                borderColor: 'rgba(255, 255, 255, 0.1)'
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.backgroundColor = 'rgba(255, 255, 255, 0.1)';
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.backgroundColor = 'rgba(255, 255, 255, 0.05)';
              }}
            >
              <div className="flex items-start gap-4">
                <div className="w-14 h-14 rounded-full bg-gradient-to-br from-amber-400 to-rose-400 flex items-center justify-center flex-shrink-0">
                  <MapPin className="w-6 h-6 text-white" />
                </div>
                <div>
                  <h3 className="text-white font-semibold mb-2">Location</h3>
                  <p className="text-gray-300">123 Beauty Lane</p>
                  <p className="text-gray-300">New York, NY 10001</p>
                </div>
              </div>
            </div>

            {/* Social Media */}
            <div className="flex gap-4 pt-4">
              <a
                href="#"
                className="w-14 h-14 rounded-full bg-white/10 backdrop-blur-lg border border-white/20 flex items-center justify-center hover:bg-gradient-to-br hover:from-amber-400 hover:to-rose-400 hover:border-transparent transition-all"
              >
                <Instagram className="w-6 h-6 text-white" />
              </a>
              <a
                href="#"
                className="w-14 h-14 rounded-full bg-white/10 backdrop-blur-lg border border-white/20 flex items-center justify-center hover:bg-gradient-to-br hover:from-amber-400 hover:to-rose-400 hover:border-transparent transition-all"
              >
                <Facebook className="w-6 h-6 text-white" />
              </a>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}