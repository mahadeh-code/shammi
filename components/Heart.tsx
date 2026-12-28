import { motion } from "framer-motion";
export default function Heart({ className = "w-32" }: { className?: string }) {
  return (
    <motion.svg viewBox="0 0 24 22" aria-hidden className={`fill-heart drop-shadow-[0_0_24px_#ff6f91] ${className}`} animate={{ scale: [1, 1.14, 1, 1.1, 1] }} transition={{ repeat: Infinity, duration: 1.8 }}>
      <path d="M12 22C5 16.500 0 12.500 0 6.800 0 3 2.900 0 6.500 0 8.800 0 10.900 1.200 12 3.100 13.100 1.200 15.200 0 17.500 0 21.100 0 24 3 24 6.800c0 5.700-5 9.700-12 15.200Z" />
    </motion.svg>
  );
}
