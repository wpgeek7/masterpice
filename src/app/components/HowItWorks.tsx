import { motion } from 'motion/react';

const steps = [
  {
    number: '01',
    title: 'Consult',
    description: 'We begin with a detailed consultation to understand your goals, skin type, and desired results.'
  },
  {
    number: '02',
    title: 'Map',
    description: 'Your brows, lips, or eyeliner are carefully mapped and shaped to suit your facial symmetry and features.'
  },
  {
    number: '03',
    title: 'Treat',
    description: 'Using safe pigments and a gentle technique, the procedure is performed with precision and comfort.'
  },
  {
    number: '04',
    title: 'Heal',
    description: 'Initial healing takes 7–14 days as the pigment softens and settles naturally into the skin.'
  },
  {
    number: '05',
    title: 'Touch-Up',
    description: 'A perfecting session after 4–8 weeks ensures balanced color, shape, and long-lasting results.'
  }
];

export function HowItWorks() {
  return (
    <section 
      className="relative"
      style={{ 
        backgroundColor: '#f5f2ef',
        position: 'relative'
      }}
    >
      {/* DESKTOP LAYOUT */}
      <div className="hidden lg:block">
        
        {/* Center Header - Full Width Above Split */}
        <motion.div
          className="text-center pt-24 pb-16 px-12"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
        >
          <p 
            className="uppercase mb-4" 
            style={{ 
              fontFamily: "'Montserrat', sans-serif",
              fontSize: '11px',
              color: '#9b8f85',
              fontWeight: 400,
              letterSpacing: '0.35em'
            }}
          >
            [ HOW IT WORKS ]
          </p>
          <h2 
            className="mb-4"
            style={{ 
              fontFamily: "'Cormorant Garamond', serif", 
              fontSize: '56px',
              fontWeight: 600,
              color: '#3d3530',
              letterSpacing: '0.01em',
              lineHeight: '1.1'
            }}
          >
            Our 5-Step Process
          </h2>
          <p 
            style={{ 
              fontFamily: "'Montserrat', sans-serif",
              fontSize: '17px',
              color: '#6b635c',
              fontWeight: 300,
              lineHeight: '1.8',
              maxWidth: '600px',
              margin: '0 auto'
            }}
          >
            A gentle, customized approach from consultation to healed results.
          </p>
        </motion.div>

        {/* Split Layout - Sticky Image + Scrolling Content */}
        <div className="flex">
          
          {/* LEFT COLUMN - STICKY IMAGE (50% width) */}
          <div className="w-1/2 relative" style={{ paddingBottom: '160px' }}>
            <div 
              className="sticky flex items-center justify-center"
              style={{
                top: '80px',
                height: 'calc(100vh - 160px)',
                paddingLeft: '80px',
                paddingRight: '40px'
              }}
            >
              <motion.div
                className="relative overflow-hidden w-full"
                style={{
                  maxWidth: '600px',
                  aspectRatio: '3/4',
                  borderRadius: '8px',
                  boxShadow: '0 12px 48px rgba(0, 0, 0, 0.1)'
                }}
                initial={{ opacity: 0, scale: 0.96 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 1.4, ease: [0.16, 1, 0.3, 1] }}
              >
                <img
                  src="https://images.unsplash.com/photo-1679517354309-9b84acabf12a?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxuYXR1cmFsJTIwYmVhdXR5JTIwcG9ydHJhaXQlMjB3b21hbiUyMG1pY3JvYmxhZGluZyUyMGJyb3dzfGVufDF8fHx8MTc2Nzg3NjIzMXww&ixlib=rb-4.1.0&q=80&w=1080"
                  alt="Masterpiece Beauty Process"
                  className="w-full h-full object-cover"
                />
              </motion.div>
            </div>
          </div>

          {/* RIGHT COLUMN - SCROLLING CONTENT (50% width) */}
          <div 
            className="w-1/2 relative"
            style={{ 
              paddingLeft: '40px',
              paddingRight: '80px',
              paddingTop: '60px',
              paddingBottom: '160px'
            }}
          >
            {/* Steps - Large spacing to create scrollable content */}
            <div>
              {steps.map((step, index) => (
                <motion.div
                  key={step.number}
                  style={{ 
                    marginBottom: index === steps.length - 1 ? '0' : '140px'
                  }}
                  initial={{ opacity: 0, y: 50 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: "-180px" }}
                  transition={{ 
                    duration: 1, 
                    ease: [0.16, 1, 0.3, 1] 
                  }}
                >
                  {/* Step Number */}
                  <p 
                    className="uppercase mb-3" 
                    style={{ 
                      fontFamily: "'Montserrat', sans-serif",
                      fontSize: '11px',
                      color: '#c9a88a',
                      fontWeight: 500,
                      letterSpacing: '0.25em'
                    }}
                  >
                    {step.number}
                  </p>

                  {/* Title */}
                  <h3 
                    style={{ 
                      fontFamily: "'Cormorant Garamond', serif",
                      fontSize: '44px',
                      fontWeight: 600,
                      color: '#3d3530',
                      letterSpacing: '0.01em',
                      marginBottom: '16px',
                      lineHeight: '1.2'
                    }}
                  >
                    {step.title}
                  </h3>

                  {/* Description */}
                  <p 
                    style={{ 
                      fontFamily: "'Montserrat', sans-serif",
                      fontSize: '17px',
                      color: '#6b635c',
                      fontWeight: 300,
                      lineHeight: '1.8',
                      maxWidth: '500px'
                    }}
                  >
                    {step.description}
                  </p>
                </motion.div>
              ))}
            </div>
          </div>

        </div>
      </div>

      {/* MOBILE LAYOUT - STACKED */}
      <div className="lg:hidden px-6 py-20">
        
        {/* Header */}
        <motion.div
          className="text-center mb-16"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
        >
          <p 
            className="uppercase mb-3" 
            style={{ 
              fontFamily: "'Montserrat', sans-serif",
              fontSize: '10px',
              color: '#9b8f85',
              fontWeight: 400,
              letterSpacing: '0.35em'
            }}
          >
            [ HOW IT WORKS ]
          </p>
          <h2 
            style={{ 
              fontFamily: "'Cormorant Garamond', serif", 
              fontSize: '40px',
              fontWeight: 600,
              color: '#3d3530',
              letterSpacing: '0.01em',
              marginBottom: '12px'
            }}
          >
            Our 5-Step Process
          </h2>
          <p 
            style={{ 
              fontFamily: "'Montserrat', sans-serif",
              fontSize: '15px',
              color: '#6b635c',
              fontWeight: 300,
              lineHeight: '1.7'
            }}
          >
            A gentle, customized approach from consultation to healed results.
          </p>
        </motion.div>

        {/* Image */}
        <motion.div
          className="relative overflow-hidden mx-auto mb-16"
          style={{
            maxWidth: '400px',
            aspectRatio: '3/4',
            borderRadius: '8px',
            boxShadow: '0 8px 36px rgba(0, 0, 0, 0.1)'
          }}
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
        >
          <img
            src="https://images.unsplash.com/photo-1679517354309-9b84acabf12a?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxuYXR1cmFsJTIwYmVhdXR5JTIwcG9ydHJhaXQlMjB3b21hbiUyMG1pY3JvYmxhZGluZyUyMGJyb3dzfGVufDF8fHx8MTc2Nzg3NjIzMXww&ixlib=rb-4.1.0&q=80&w=1080"
            alt="Masterpiece Beauty Process"
            className="w-full h-full object-cover"
          />
        </motion.div>

        {/* Steps */}
        <div className="space-y-12 max-w-md mx-auto">
          {steps.map((step, index) => (
            <motion.div
              key={step.number}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ 
                duration: 0.8, 
                delay: index * 0.1,
                ease: [0.16, 1, 0.3, 1] 
              }}
            >
              {/* Step Number */}
              <p 
                className="uppercase mb-2" 
                style={{ 
                  fontFamily: "'Montserrat', sans-serif",
                  fontSize: '10px',
                  color: '#c9a88a',
                  fontWeight: 500,
                  letterSpacing: '0.25em'
                }}
              >
                {step.number}
              </p>

              {/* Title */}
              <h3 
                style={{ 
                  fontFamily: "'Cormorant Garamond', serif",
                  fontSize: '28px',
                  fontWeight: 600,
                  color: '#3d3530',
                  letterSpacing: '0.01em',
                  marginBottom: '8px'
                }}
              >
                {step.title}
              </h3>

              {/* Description */}
              <p 
                style={{ 
                  fontFamily: "'Montserrat', sans-serif",
                  fontSize: '15px',
                  color: '#6b635c',
                  fontWeight: 300,
                  lineHeight: '1.7'
                }}
              >
                {step.description}
              </p>
            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
}