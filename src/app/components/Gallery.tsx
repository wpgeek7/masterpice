import { motion, useScroll, useInView } from 'motion/react';
import { useRef, useState } from 'react';

export function Gallery() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });
  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null);

  const galleryItems = [
    {
      image: "https://images.unsplash.com/photo-1620508467736-0140acd17ce4?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxwZXJtYW5lbnQlMjBtYWtldXAlMjBleWVicm93c3xlbnwxfHx8fDE3NjkxNjQ4MTl8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
      size: 'large' // Large hero image
    },
    {
      image: "https://images.unsplash.com/photo-1570172619644-dfd03ed5d881?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxiZWF1dHklMjB0cmVhdG1lbnQlMjBmYWNpYWx8ZW58MXx8fHwxNzY5MTY0ODIwfDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
      size: 'medium'
    },
    {
      image: "https://images.unsplash.com/photo-1737352777897-e22953991a32?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxzcGElMjBtYXNzYWdlJTIwdGhlcmFweXxlbnwxfHx8fDE3NjkwNzAxODR8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
      size: 'small'
    },
    {
      image: "https://images.unsplash.com/photo-1585261941042-5da0c5f1f0a9?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjb3NtZXRpYyUyMG1ha2V1cCUyMGFydGlzdHxlbnwxfHx8fDE3NjkxNjQ4MjB8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
      size: 'small'
    },
    {
      image: "https://images.unsplash.com/photo-1626383137804-ff908d2753a2?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxiZWF1dHklMjBzYWxvbiUyMGludGVyaW9yfGVufDF8fHx8MTc2OTE2NDgyMXww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
      size: 'wide'
    },
    {
      image: "https://images.unsplash.com/photo-1608571899793-a1c0c27a7555?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxza2luY2FyZSUyMHRyZWF0bWVudHxlbnwxfHx8fDE3NjkwODU5MjV8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
      size: 'tall'
    },
    {
      image: "https://images.unsplash.com/photo-1767536026043-69498c0fc580?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxsYXNoJTIwZXh0ZW5zaW9ucyUyMGJlYXV0eXxlbnwxfHx8fDE3NjkxNjQ4MjF8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
      size: 'medium'
    },
    {
      image: "https://images.unsplash.com/photo-1724124658760-05c3a8d2c077?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxiZWF1dHklMjBwcm9mZXNzaW9uYWwlMjBhcnRpc3R8ZW58MXx8fHwxNjkxNjQ4MjJ8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
      size: 'small'
    }
  ];

  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
    layoutEffect: false
  });

  // Get grid classes based on size
  const getGridClasses = (size: string) => {
    switch (size) {
      case 'large':
        return 'col-span-2 row-span-2'; // Big square
      case 'wide':
        return 'col-span-2 row-span-1'; // Wide rectangle
      case 'tall':
        return 'col-span-1 row-span-2'; // Tall rectangle
      case 'medium':
        return 'col-span-1 row-span-1'; // Regular square
      case 'small':
        return 'col-span-1 row-span-1'; // Small square
      default:
        return 'col-span-1 row-span-1';
    }
  };

  return (
    <section 
      ref={ref} 
      className="relative py-20 lg:py-24 overflow-hidden" 
      style={{ backgroundColor: '#ffffff', position: 'relative' }}
    >
      <div className="max-w-[1600px] mx-auto px-6 lg:px-12">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
          transition={{ duration: 1.2, ease: [0.16, 1, 0.3, 1] }}
          className="text-center mb-12 lg:mb-16"
        >
          <motion.p 
            className="text-[10px] uppercase tracking-[0.5em] mb-6" 
            initial={{ opacity: 0, letterSpacing: '0.8em' }}
            animate={isInView ? { opacity: 1, letterSpacing: '0.5em' } : { opacity: 0, letterSpacing: '0.8em' }}
            transition={{ duration: 1.0, delay: 0.2 }}
            style={{ 
              fontFamily: "'Montserrat', sans-serif",
              color: '#999',
              fontWeight: 400
            }}
          >
            [ GALLERY ]
          </motion.p>
          <motion.h2 
            className="text-4xl md:text-5xl lg:text-7xl mb-6" 
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
            transition={{ duration: 1.0, delay: 0.3 }}
            style={{ 
              fontFamily: "'Cormorant Garamond', serif", 
              fontWeight: 600,
              color: '#2b1f1a',
              letterSpacing: '-0.02em'
            }}
          >
            Our artistry in action
          </motion.h2>
          <motion.p 
            className="text-base lg:text-lg max-w-3xl mx-auto" 
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
            transition={{ duration: 1.0, delay: 0.4 }}
            style={{ 
              fontFamily: "'Montserrat', sans-serif",
              fontWeight: 300,
              color: '#6b6058',
              lineHeight: '1.8'
            }}
          >
            Explore the transformative results of our expert beauty treatments<br className="hidden sm:block" />
            and witness the dedication we bring to every client.
          </motion.p>
        </motion.div>

        {/* Custom Asymmetric Grid Gallery */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={isInView ? { opacity: 1 } : { opacity: 0 }}
          transition={{ duration: 0.8, delay: 0.5 }}
          className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 auto-rows-[200px] gap-4 md:gap-5"
        >
          {galleryItems.map((item, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 40 }}
              animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 40 }}
              transition={{ 
                duration: 0.8, 
                delay: index * 0.08,
                ease: [0.19, 1.0, 0.22, 1.0]
              }}
              onMouseEnter={() => setHoveredIndex(index)}
              onMouseLeave={() => setHoveredIndex(null)}
              className={`relative overflow-hidden rounded-lg cursor-pointer group ${getGridClasses(item.size)}`}
              style={{ position: 'relative' }}
            >
              <motion.img
                src={item.image}
                alt={`Gallery image ${index + 1}`}
                className="w-full h-full object-cover"
                style={{
                  transform: hoveredIndex === index ? 'scale(1.08)' : 'scale(1)',
                  transition: 'transform 0.8s cubic-bezier(0.19, 1.0, 0.22, 1.0)'
                }}
              />
              
              {/* Overlay on hover */}
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: hoveredIndex === index ? 1 : 0 }}
                transition={{ duration: 0.4, ease: [0.19, 1.0, 0.22, 1.0] }}
                className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/20 to-transparent"
              />
              
              {/* Border effect on hover */}
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: hoveredIndex === index ? 1 : 0 }}
                transition={{ duration: 0.3 }}
                className="absolute inset-0 border-2 pointer-events-none rounded-lg"
                style={{ borderColor: '#c9a88a' }}
              />
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}