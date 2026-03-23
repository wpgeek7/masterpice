import { motion } from 'motion/react';
import { useState } from 'react';
import { Star, ChevronLeft, ChevronRight, Quote } from 'lucide-react';

export function Testimonials() {
  const [currentTestimonial, setCurrentTestimonial] = useState(0);

  const testimonials = [
    {
      name: "Sarah Mitchell",
      role: "Marketing Executive",
      image: "https://images.unsplash.com/photo-1623594675959-02360202d4d6?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxwcm9mZXNzaW9uYWwlMjB3b21hbiUyMHBvcnRyYWl0fGVufDF8fHx8MTc2Nzc1NjcxM3ww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
      text: "Life-changing experience! I wake up every morning with perfect brows. The artistry and attention to detail is exceptional. I've recommended this studio to all my friends.",
      rating: 5
    },
    {
      name: "Emily Rodriguez",
      role: "Fashion Designer",
      image: "https://images.unsplash.com/photo-1742291813184-0948ed339d0a?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxlbGVnYW50JTIwYmVhdXR5JTIwZGV0YWlsc3xlbnwxfHx8fDE3Njc4NTYyODF8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
      text: "The most natural-looking results I've ever seen. You can't even tell they're microbladed! The artist truly understood my vision and exceeded all expectations.",
      rating: 5
    },
    {
      name: "Jessica Chen",
      role: "Entrepreneur",
      image: "https://images.unsplash.com/photo-1633526543913-d30e3c230d1f?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxzcGElMjB0cmVhdG1lbnQlMjBoYW5kc3xlbnwxfHx8fDE3Njc4Mjg3NzB8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
      text: "Professional, clean, and absolutely stunning results. The entire process was comfortable and the staff made me feel so welcome. Best decision I've ever made!",
      rating: 5
    }
  ];

  const next = () => setCurrentTestimonial((prev) => (prev + 1) % testimonials.length);
  const prev = () => setCurrentTestimonial((prev) => (prev - 1 + testimonials.length) % testimonials.length);

  return (
    <section className="py-32 bg-gradient-to-b from-gray-50 to-white relative overflow-hidden" style={{ position: 'relative' }}>
      {/* Decorative Elements */}
      <div className="absolute top-20 left-10 w-64 h-64 bg-amber-200 rounded-full blur-3xl opacity-20" />
      <div className="absolute bottom-20 right-10 w-96 h-96 bg-rose-200 rounded-full blur-3xl opacity-20" />

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-20"
        >
          <span className="inline-block mb-4 text-sm tracking-[0.3em] text-amber-600 uppercase">
            Testimonials
          </span>
          <h2 className="text-5xl md:text-6xl font-light mb-6">
            What Our Clients
            <br />
            <span className="font-bold italic">Are Saying</span>
          </h2>
          <div className="w-20 h-1 bg-gradient-to-r from-amber-400 to-rose-400 mx-auto" />
        </motion.div>

        {/* Testimonial Slider */}
        <div className="max-w-5xl mx-auto">
          <div className="relative">
            {/* Quote Icon */}
            <div className="absolute -top-8 left-1/2 -translate-x-1/2 w-20 h-20 bg-gradient-to-br from-amber-400 to-rose-400 rounded-full flex items-center justify-center opacity-20">
              <Quote className="w-10 h-10 text-white" />
            </div>

            <motion.div
              key={currentTestimonial}
              initial={{ opacity: 0, x: 100 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -100 }}
              transition={{ duration: 0.5 }}
              className="bg-white rounded-3xl shadow-2xl p-12 md:p-16"
            >
              {/* Stars */}
              <div className="flex justify-center gap-1 mb-8">
                {[...Array(testimonials[currentTestimonial].rating)].map((_, i) => (
                  <Star key={i} className="w-6 h-6 fill-amber-400 text-amber-400" />
                ))}
              </div>

              {/* Text */}
              <p className="text-2xl md:text-3xl font-light text-gray-700 text-center mb-12 leading-relaxed italic">
                "{testimonials[currentTestimonial].text}"
              </p>

              {/* Author */}
              <div className="flex items-center justify-center gap-6">
                <div className="w-16 h-16 rounded-full overflow-hidden ring-4 ring-amber-400/20">
                  <img
                    src={testimonials[currentTestimonial].image}
                    alt={testimonials[currentTestimonial].name}
                    className="w-full h-full object-cover"
                  />
                </div>
                <div>
                  <h4 className="font-semibold text-lg">{testimonials[currentTestimonial].name}</h4>
                  <p className="text-gray-500">{testimonials[currentTestimonial].role}</p>
                </div>
              </div>
            </motion.div>

            {/* Navigation */}
            <div className="flex justify-center gap-4 mt-12">
              <button
                onClick={prev}
                className="w-14 h-14 rounded-full bg-white shadow-lg hover:shadow-xl flex items-center justify-center hover:scale-110 transition-all"
              >
                <ChevronLeft className="w-6 h-6" />
              </button>
              
              {/* Dots */}
              <div className="flex items-center gap-2 px-4">
                {testimonials.map((_, index) => (
                  <button
                    key={index}
                    onClick={() => setCurrentTestimonial(index)}
                    className={`h-2 rounded-full transition-all ${
                      index === currentTestimonial
                        ? 'w-8 bg-gradient-to-r from-amber-400 to-rose-400'
                        : 'w-2 bg-gray-300 hover:bg-gray-400'
                    }`}
                  />
                ))}
              </div>

              <button
                onClick={next}
                className="w-14 h-14 rounded-full bg-white shadow-lg hover:shadow-xl flex items-center justify-center hover:scale-110 transition-all"
              >
                <ChevronRight className="w-6 h-6" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}