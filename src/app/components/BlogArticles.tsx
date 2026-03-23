import { motion } from 'motion/react';
import { ArrowRight } from 'lucide-react';

export function BlogArticles() {
  const articles = [
    {
      image: "https://images.unsplash.com/photo-1731514721772-329626f84c8b?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxiZWF1dHklMjBjbGluaWMlMjBpbnRlcmlvcnxlbnwxfHx8fDE3Njc4NTY4NjV8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
      title: "Essential Microblading Aftercare Tips",
      date: "January 15, 2026"
    },
    {
      image: "https://images.unsplash.com/photo-1738854336436-4f65bac3bba0?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxleWVicm93JTIwdHJlYXRtZW50JTIwZGV0YWlsfGVufDF8fHx8MTc2Nzg1Njg2Nnww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
      title: "How to Choose the Right Brow Shape",
      date: "January 10, 2026"
    },
    {
      image: "https://images.unsplash.com/photo-1757800945942-cdc006f6f5eb?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxiZWF1dHklMjBwcm9kdWN0cyUyMHNoZWxmfGVufDF8fHx8MTc2Nzg1Njg2Nnww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
      title: "Our Premium Product Line",
      date: "January 5, 2026"
    }
  ];

  return (
    <section className="py-32 bg-[#f8f6f3]" style={{ position: 'relative' }}>
      <div className="max-w-[1400px] mx-auto px-8">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="text-center mb-20"
        >
          <h2 className="text-[70px] md:text-[80px] font-light text-gray-900 mb-4 leading-[1.1]">
            Articles from<br />our blog
          </h2>
        </motion.div>

        {/* Articles Grid */}
        <div className="grid md:grid-cols-3 gap-12">
          {articles.map((article, index) => (
            <motion.article
              key={article.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              className="group cursor-pointer"
            >
              <div className="aspect-[4/5] mb-6 overflow-hidden">
                <img
                  src={article.image}
                  alt={article.title}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
              </div>
              <p className="text-xs text-gray-500 mb-3 tracking-[0.15em] uppercase">{article.date}</p>
              <h3 className="text-xl font-light text-gray-900 mb-4 group-hover:text-[#A9814B] transition-colors leading-snug">
                {article.title}
              </h3>
              <button className="inline-flex items-center gap-2 text-[#c9a88a] hover:text-[#A9814B] text-xs tracking-[0.15em] group-hover:gap-4 transition-all uppercase">
                <span>Read More</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}