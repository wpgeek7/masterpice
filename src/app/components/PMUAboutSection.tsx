import { motion } from 'motion/react';
import { ImageWithFallback } from '@/app/components/figma/ImageWithFallback';

export function PMUAboutSection() {
  return (
    <section className="relative py-20 lg:py-32 overflow-hidden" style={{ backgroundColor: '#ffffff', position: 'relative' }}>
      <div className="max-w-[1600px] mx-auto px-6 lg:px-16">
        
        {/* Two Column Layout - More spacious */}
        <div className="grid grid-cols-1 lg:grid-cols-[1.1fr_1fr] gap-16 lg:gap-24 items-center">
          
          {/* Left - Image */}
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-150px" }}
            transition={{ 
              duration: 1.0, 
              ease: [0.19, 1.0, 0.22, 1.0]
            }}
            className="relative order-2 lg:order-1"
          >
            <div className="relative overflow-hidden rounded-2xl" style={{ aspectRatio: '5/6' }}>
              <motion.div
                whileHover={{ scale: 1.02 }}
                transition={{ duration: 0.7, ease: [0.19, 1.0, 0.22, 1.0] }}
                className="w-full h-full"
              >
                <ImageWithFallback
                  src="https://images.unsplash.com/photo-1735151226446-1d364b4adc2f?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxleWVicm93JTIwbWljcm9ibGFkaW5nJTIwYmVhdXR5JTIwdHJlYXRtZW50fGVufDF8fHx8MTc3MDExNTU3M3ww&ixlib=rb-4.1.0&q=80&w=1080"
                  alt="Permanent Makeup Services"
                  className="w-full h-full object-cover"
                  style={{
                    filter: 'brightness(1.05) contrast(1.05)'
                  }}
                />
              </motion.div>
            </div>

            {/* Floating Accent Box */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 1.2, delay: 0.4, ease: [0.19, 1.0, 0.22, 1.0] }}
              className="absolute -bottom-8 left-2 lg:-left-12 bg-white p-5 lg:p-10 shadow-2xl rounded-xl"
              style={{
                maxWidth: '240px',
                boxShadow: '0 20px 60px rgba(0,0,0,0.12)'
              }}
            >
              <p
                className="text-base lg:text-lg mb-2"
                style={{
                  fontFamily: "'Montserrat', sans-serif",
                  color: '#c9a88a',
                  fontWeight: 600,
                  textTransform: 'uppercase',
                  letterSpacing: '0.05em'
                }}
              >
                Wake Up Beautiful
              </p>
              <p
                className="text-xs lg:text-sm"
                style={{
                  fontFamily: "'Montserrat', sans-serif",
                  color: '#6b5f58',
                  fontWeight: 400,
                  lineHeight: '1.6'
                }}
              >
                Effortless beauty that lasts
              </p>
            </motion.div>
          </motion.div>

          {/* Right - Content */}
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-150px" }}
            transition={{ 
              duration: 1.0, 
              delay: 0.2,
              ease: [0.19, 1.0, 0.22, 1.0]
            }}
            className="space-y-8 order-1 lg:order-2"
          >
            {/* Overline */}
            <motion.div
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: 0.3 }}
              className="flex items-center gap-4"
            >
              <div 
                className="h-[1px] w-12" 
                style={{ backgroundColor: '#c9a88a' }}
              />
              <p
                className="text-xs uppercase tracking-[0.2em]"
                style={{
                  fontFamily: "'Montserrat', sans-serif",
                  color: '#c9a88a',
                  fontWeight: 600
                }}
              >
                Effortless Beauty
              </p>
            </motion.div>

            {/* Heading */}
            <motion.h2
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: 0.4, ease: [0.19, 1.0, 0.22, 1.0] }}
              className="text-4xl md:text-5xl lg:text-6xl leading-[1.1]"
              style={{
                fontFamily: "'Cormorant Garamond', serif",
                color: '#2c2523',
                fontWeight: 600,
                letterSpacing: '-0.02em'
              }}
            >
              Wake Up to{' '}
              <span style={{ color: '#c9a88a', fontStyle: 'italic' }}>Effortless Beauty</span>
            </motion.h2>

            {/* Description Paragraphs */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: 0.5, ease: [0.19, 1.0, 0.22, 1.0] }}
              className="space-y-6 pt-2"
            >
              <p
                className="text-base lg:text-lg leading-[1.8]"
                style={{
                  fontFamily: "'Montserrat', sans-serif",
                  color: '#6b5f58',
                  fontWeight: 400
                }}
              >
                Imagine starting your day with perfectly shaped brows, softly tinted lips, and beautifully defined eyes—without the hassle of daily makeup. Whether you're rushing to work, hitting the gym, or enjoying a night out, permanent makeup ensures you always look polished and confident.
              </p>
              
              <p
                className="text-base lg:text-lg leading-[1.8]"
                style={{
                  fontFamily: "'Montserrat', sans-serif",
                  color: '#6b5f58',
                  fontWeight: 400
                }}
              >
                At Masterpiece Permanent Makeup & Aesthetics we use the newest and safest techniques to create natural-looking enhancements tailored to your unique features. Our approach prioritizes skin safety, precision, and a soft, effortless finish, so you'll never have to worry about harsh or artificial results.
              </p>
            </motion.div>

            {/* Closing Statement */}
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: 0.6, ease: [0.19, 1.0, 0.22, 1.0] }}
              className="text-base lg:text-lg leading-[1.8] italic pt-2"
              style={{
                fontFamily: "'Cormorant Garamond', serif",
                color: '#3d3530',
                fontWeight: 400
              }}
            >
              Whether you're looking for flawless brows, smudge-proof eyeliner, or beautifully enhanced lips, permanent makeup is the perfect way to enhance your natural beauty—effortlessly.
            </motion.p>
          </motion.div>

        </div>

      </div>
    </section>
  );
}