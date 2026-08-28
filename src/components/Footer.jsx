import { motion } from "framer-motion";

export default function Footer() {
  return (
    <motion.footer
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.6, ease: "easeOut" }}
      className="bg-black/40 backdrop-blur-xl border-t border-white/10 py-8 sm:py-10"
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <p className="text-sm sm:text-base text-white">
          &copy; 2026 Vann Saa Portfolio. All rights reserved.
        </p>
        <p className="mt-2 text-xs sm:text-sm text-blue-200">
          Designed and Developed by Savann
        </p>
      </div>
    </motion.footer>
  );
}
