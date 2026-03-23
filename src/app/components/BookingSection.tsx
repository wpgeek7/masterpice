import { Calendar, Clock, User, Mail, Phone, ChevronLeft, ChevronRight } from 'lucide-react';
import { motion } from 'motion/react';
import { useState } from 'react';
import { PrimaryButton } from './ui/PrimaryButton';

export function BookingSection() {
  const [selectedDate, setSelectedDate] = useState(15);

  const daysInMonth = Array.from({ length: 31 }, (_, i) => i + 1);

  return (
    <section className="py-32 bg-white" style={{ position: 'relative' }}>
      <div className="max-w-[1400px] mx-auto px-6">
        <motion.h2
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-5xl md:text-6xl font-light text-[#A9814B] mb-16 text-center"
        >
          Working hours
        </motion.h2>

        <div className="grid lg:grid-cols-2 gap-16">
          {/* Calendar */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="bg-[#faf9f7] rounded-lg p-8"
          >
            {/* Calendar Header */}
            <div className="flex items-center justify-between mb-8">
              <button className="p-2 hover:bg-white rounded-lg transition-colors">
                <ChevronLeft className="w-5 h-5" />
              </button>
              <h3 className="text-xl font-light">January 2026</h3>
              <button className="p-2 hover:bg-white rounded-lg transition-colors">
                <ChevronRight className="w-5 h-5" />
              </button>
            </div>

            {/* Days of Week */}
            <div className="grid grid-cols-7 gap-2 mb-4">
              {['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'].map((day) => (
                <div key={day} className="text-center text-sm text-gray-500 font-light py-2">
                  {day}
                </div>
              ))}
            </div>

            {/* Calendar Days */}
            <div className="grid grid-cols-7 gap-2">
              {daysInMonth.map((day) => (
                <button
                  key={day}
                  onClick={() => setSelectedDate(day)}
                  className={`aspect-square rounded-lg flex items-center justify-center text-sm transition-colors ${
                    day === selectedDate
                      ? 'bg-[#c9a88a] text-white'
                      : 'hover:bg-white'
                  }`}
                >
                  {day}
                </button>
              ))}
            </div>
          </motion.div>

          {/* Appointment Form */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <h3 className="text-2xl font-light text-[#A9814B] mb-8">Book an appointment</h3>
            <form className="space-y-6">
              <div>
                <input
                  type="text"
                  placeholder="Your Name"
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:border-[#c9a88a] transition-colors"
                />
              </div>
              <div>
                <input
                  type="email"
                  placeholder="Your Email"
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:border-[#c9a88a] transition-colors"
                />
              </div>
              <div>
                <input
                  type="tel"
                  placeholder="Phone Number"
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:border-[#c9a88a] transition-colors"
                />
              </div>
              <div>
                <select className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:border-[#c9a88a] transition-colors text-gray-600">
                  <option>Select Service</option>
                  <option>Microblading</option>
                  <option>Powder Brows</option>
                  <option>Combination Brows</option>
                </select>
              </div>
              <div>
                <textarea
                  placeholder="Additional Notes"
                  rows={4}
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:border-[#c9a88a] transition-colors resize-none"
                />
              </div>
              <PrimaryButton type="submit">
                BOOK APPOINTMENT
              </PrimaryButton>
            </form>
          </motion.div>
        </div>
      </div>
    </section>
  );
}