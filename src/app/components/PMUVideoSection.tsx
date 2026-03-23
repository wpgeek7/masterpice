import { motion } from 'motion/react';

export function PMUVideoSection() {
  return (
    <section className="relative py-16 lg:py-24 overflow-hidden" style={{ backgroundColor: '#ffffff', position: 'relative' }}>
      <div className="max-w-[1200px] mx-auto px-6 lg:px-12">
        
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
          className="relative rounded-2xl overflow-hidden shadow-2xl"
          style={{ aspectRatio: '16/9' }}
        >
          {/* Video Container */}
          <div className="relative w-full h-full bg-gray-100">
            <iframe
              src="https://drive.google.com/file/d/YOUR_VIDEO_ID/preview"
              className="absolute inset-0 w-full h-full"
              allow="autoplay"
              title="Permanent Makeup Services Introduction"
              style={{ border: 'none' }}
            />
            
            {/* Fallback message */}
            <div className="absolute inset-0 flex items-center justify-center bg-gradient-to-br from-[#faf8f6] to-[#f5f2ef]">
              <div className="text-center p-8">
                <p 
                  className="text-lg mb-2"
                  style={{ 
                    fontFamily: "'Cormorant Garamond', serif",
                    color: '#2b2520',
                    fontWeight: 600
                  }}
                >
                  Video Introduction
                </p>
                <p 
                  className="text-sm"
                  style={{ 
                    fontFamily: "'Montserrat', sans-serif",
                    color: '#6b6058',
                    fontWeight: 400
                  }}
                >
                  Replace with your Google Drive video link
                </p>
              </div>
            </div>
          </div>

          {/* Decorative Border */}
          <div 
            className="absolute inset-0 pointer-events-none rounded-2xl"
            style={{ 
              border: '1px solid rgba(201, 168, 138, 0.2)'
            }}
          />
        </motion.div>

        {/* Optional Caption */}
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
          className="text-center mt-6 text-sm"
          style={{ 
            fontFamily: "'Montserrat', sans-serif",
            color: '#6b6058',
            fontWeight: 400,
            fontStyle: 'italic'
          }}
        >
          Discover the art of permanent makeup
        </motion.p>

      </div>
    </section>
  );
}
