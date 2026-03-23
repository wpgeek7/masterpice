import { motion, useScroll, useTransform, useInView } from 'motion/react';
import { useRef } from 'react';
import { Calendar, Phone, Mail } from 'lucide-react';
import { Button } from './ui/button';

export function CTA() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });
  const { scrollYProgress } = useScroll({ target: ref, layoutEffect: false });
  const backgroundY = useTransform(scrollYProgress, [0, 1], ['0%', '20%']);

  return (
    <section ref={ref} className="relative py-32 px-6 overflow-hidden" style={{ position: 'relative' }}>
      {/* Parallax Background */}
      <div className="absolute inset-0">
        <motion.img
          src="https://images.unsplash.com/photo-1764694187721-a5035d777fdf?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxsdXh1cnklMjBiZWF1dHklMjBzdHVkaW98ZW58MXx8fHwxNzY3ODU2MDczfDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
          alt="Luxury beauty studio"
          className="w-full h-full object-cover"
          style={{ y: backgroundY }}
        />
        <div className="absolute inset-0 bg-gradient-to-r from-black/90 via-black/80 to-black/70" />
      </div>

      {/* Content */}
      <div className="relative z-10 max-w-5xl mx-auto text-center">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 50 }}
          transition={{ duration: 0.8 }}
        >
          <h2 className="text-4xl md:text-6xl font-bold text-white mb-6">
            Ready to Transform Your Brows?
          </h2>
          <p className="text-xl md:text-2xl text-gray-300 mb-12 leading-relaxed">
            Book your complimentary consultation today and discover how microblading
            can enhance your natural beauty
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="flex flex-col sm:flex-row gap-6 justify-center mb-16"
        >
          <Button
            size="lg"
            className="bg-gradient-to-r from-amber-500 to-rose-500 hover:from-amber-600 hover:to-rose-600 text-white px-10 py-7 text-lg group"
          >
            <Calendar className="mr-2 group-hover:scale-110 transition-transform" />
            Book Now
          </Button>
          <Button
            size="lg"
            variant="outline"
            className="border-2 border-white text-white hover:bg-white hover:text-gray-900 px-10 py-7 text-lg"
          >
            <Phone className="mr-2" />
            Call Us
          </Button>
        </motion.div>

        {/* Contact Info */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
          transition={{ duration: 0.8, delay: 0.4 }}
          className="flex flex-col md:flex-row gap-8 justify-center items-center text-gray-300"
        >
          <div className="flex items-center gap-3">
            <Phone className="w-5 h-5 text-amber-400" />
            <span className="text-lg">(555) 123-4567</span>
          </div>
          <div className="hidden md:block w-px h-6 bg-gray-600" />
          <div className="flex items-center gap-3">
            <Mail className="w-5 h-5 text-amber-400" />
            <span className="text-lg">hello@microbladingstudio.com</span>
          </div>
        </motion.div>
      </div>
    </section>
  );
}