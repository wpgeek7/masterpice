import { User } from 'lucide-react';
import { motion } from 'motion/react';

export function TopBar() {
  return (
    <motion.div 
      initial={{ y: -20, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.6 }}
      className="bg-[#f8f6f3] border-b border-[#e6dfd7] py-2 md:py-3 px-4 md:px-6"
    >
      <div className="max-w-[1400px] mx-auto flex items-center justify-between">
        <span className="hidden md:inline text-[11px] tracking-wider text-gray-600 font-light">masterpiecepmu.com</span>
        <div className="hidden md:flex flex-1"></div>
        <span className="text-[10px] md:text-[11px] tracking-[0.1em] md:tracking-[0.15em] text-gray-900 font-medium text-center flex-1 md:flex-initial">
          Premium Beauty & Permanent Makeup Services by <span className="text-[#A9814B] font-semibold">Masterpiece</span>
        </span>
      </div>
    </motion.div>
  );
}