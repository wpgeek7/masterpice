import { motion } from 'motion/react';
import { useState } from 'react';
import { SectionLabel } from './SectionLabel';

export function GalleryShowcase() {
  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null);

  const galleryImages = [
    // ROW 1: 1 large (2 cols) + 3 medium (3 cols) + 1 small (1 col) = 6 columns total
    {
      src: "https://images.unsplash.com/photo-1764605513384-25dbbffb29cb?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxwZXJtYW5lbnQlMjBtYWtldXAlMjBhcnRpc3R8ZW58MXx8fHwxNzY4MDQyNTUyfDA&ixlib=rb-4.1.0&q=80&w=1080",
      alt: "Permanent makeup artistry",
      size: 'large' // Large hero image - cols 1-2, rows 1-2
    },
    {
      src: "https://images.unsplash.com/photo-1746708810803-722593e53772?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtaWNyb2JsYWRpbmclMjBleWVicm93JTIwcHJvY2VkdXJlfGVufDF8fHx8MTc2OTE2NTE1MXww&ixlib=rb-4.1.0&q=80&w=1080",
      alt: "Microblading eyebrow procedure",
      size: 'medium' // col 3, row 1
    },
    {
      src: "https://images.unsplash.com/photo-1585885970325-81cba4494c27?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxleWVicm93JTIwbWljcm9ibGFkaW5nfGVufDF8fHx8MTc2Nzk3OTc4Nnww&ixlib=rb-4.1.0&q=80&w=1080",
      alt: "Eyebrow microblading treatment",
      size: 'medium' // col 4, row 1
    },
    {
      src: "https://images.unsplash.com/photo-1749044188291-eef627945fdc?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxiZWF1dHklMjB0cmVhdG1lbnQlMjBjbG9zZXxlbnwxfHx8fDE3NjkxNjUyOTZ8MA&ixlib=rb-4.1.0&q=80&w=1080",
      alt: "Beauty treatment close up",
      size: 'medium' // col 5, row 1
    },
    {
      src: "https://images.unsplash.com/photo-1768657890219-bfb18a58e0fa?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxsaXAlMjBmaWxsZXIlMjB0cmVhdG1lbnR8ZW58MXx8fHwxNjkxNjUxNTJ8MA&ixlib=rb-4.1.0&q=80&w=1080",
      alt: "Lip blush permanent makeup",
      size: 'small' // col 6, row 1
    },
    
    // ROW 2: Continue from large image (cols 1-2) + 1 wide (2 cols) + 1 small (1 col) + 1 small (1 col)
    {
      src: "https://images.unsplash.com/photo-1635083705167-485053848455?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxiZWF1dHklMjBjb3NtZXRpY3MlMjBwcm9kdWN0c3xlbnwxfHx8fDE3NjkxMDA3ODB8MA&ixlib=rb-4.1.0&q=80&w=1080",
      alt: "Beauty cosmetics products",
      size: 'wide' // cols 3-4, row 2
    },
    {
      src: "https://images.unsplash.com/photo-1570172619644-dfd03ed5d881?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxmYWNpYWwlMjB0cmVhdG1lbnR8ZW58MXx8fHwxNjgwMzg2NDB8MA&ixlib=rb-4.1.0&q=80&w=1080",
      alt: "Facial skin rejuvenation",
      size: 'small' // col 5, row 2 - changed from 'tall' to 'small'
    },
    {
      src: "https://images.unsplash.com/photo-1516815989420-9cb5ef0fce78?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxmYWNpYWwlMjBtYXNrJTIwdHJlYXRtZW50fGVufDF8fHx8MTc2OTE2NTE1MXww&ixlib=rb-4.1.0&q=80&w=1080",
      alt: "Facial mask treatment",
      size: 'small' // col 6, row 2
    },
    
    // ROW 3: 1 wide (2 cols) + 4 small (4 cols) = 6 columns
    {
      src: "https://images.unsplash.com/photo-1644903751036-adeda377f28d?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxicm93JTIwbGFtaW5hdGlvbnxlbnwxfHx8fDE3NjgwNDYwNDl8MA&ixlib=rb-4.1.0&q=80&w=1080",
      alt: "Brow lamination treatment",
      size: 'wide' // cols 1-2, row 3
    },
    {
      src: "https://images.unsplash.com/photo-1623282788208-d8b90baf5e74?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxiZWF1dHklMjBzcGElMjByZWxheGF0aW9ufGVufDF8fHx8MTc2OTE2NTE1Mnww&ixlib=rb-4.1.0&q=80&w=1080",
      alt: "Beauty spa relaxation",
      size: 'small' // col 3, row 3
    },
    {
      src: "https://images.unsplash.com/photo-1709477542153-5bedab2b5657?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjb3NtZXRpYyUyMHByb2NlZHVyZSUyMGRldGFpbHxlbnwxfHx8fDE3NjkxNjUyOTZ8MA&ixlib=rb-4.1.0&q=80&w=1080",
      alt: "Cosmetic procedure detail",
      size: 'small' // col 4, row 3
    },
    {
      src: "https://images.unsplash.com/photo-1600428877878-1a0fd85beda8?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxza2luY2FyZSUyMGZhY2lhbCUyMG1hc3NhZ2V8ZW58MXx8fHwxNjkxNjUxNTR8MA&ixlib=rb-4.1.0&q=80&w=1080",
      alt: "Skincare facial massage",
      size: 'small' // col 5, row 3
    },
    {
      src: "https://images.unsplash.com/photo-1662289031972-df424bb541bc?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxsdXh1cnklMjBiZWF1dHklMjBzYWxvbnxlbnwxfHx8fDE3NjkwNTI3MDJ8MA&ixlib=rb-4.1.0&q=80&w=1080",
      alt: "Luxury beauty salon",
      size: 'small' // col 6, row 3
    }
  ];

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
    <section className="relative py-24 lg:py-32 overflow-hidden" style={{ backgroundColor: '#f5f2ef', position: 'relative' }}>
      <div className="relative max-w-[1600px] mx-auto px-6 lg:px-12">
        
        {/* Header */}
        <motion.div
          className="mb-12 lg:mb-16"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 1.2, ease: [0.16, 1, 0.3, 1] }}
        >
          <div className="flex justify-start">
            <SectionLabel text="GALLERY" showLeftLine={false} />
          </div>
          
          <motion.h2 
            className="text-4xl md:text-5xl lg:text-7xl mb-6" 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 1.0, delay: 0.3 }}
            style={{ 
              fontFamily: "'Cormorant Garamond', serif", 
              fontWeight: 600,
              color: '#2b1f1a',
              letterSpacing: '-0.02em'
            }}
          >
            Masterpiece Moments
          </motion.h2>
          <motion.p 
            className="text-base lg:text-lg max-w-3xl" 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 1.0, delay: 0.4 }}
            style={{ 
              fontFamily: "'Montserrat', sans-serif",
              fontWeight: 300,
              color: '#6b6058',
              lineHeight: '1.8'
            }}
          >
            Explore the transformative results of our expert beauty treatments
            and witness the dedication we bring to every client.
          </motion.p>
        </motion.div>

        {/* Custom Asymmetric Grid Gallery */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.5 }}
          className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 auto-rows-[180px] md:auto-rows-[220px] gap-3 md:gap-4 lg:gap-5"
        >
          {galleryImages.map((image, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ 
                duration: 0.8, 
                delay: index * 0.08,
                ease: [0.19, 1.0, 0.22, 1.0]
              }}
              onMouseEnter={() => setHoveredIndex(index)}
              onMouseLeave={() => setHoveredIndex(null)}
              className={`relative overflow-hidden rounded-lg cursor-pointer group ${getGridClasses(image.size)}`}
              style={{ position: 'relative' }}
            >
              <motion.img
                src={image.src}
                alt={image.alt}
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