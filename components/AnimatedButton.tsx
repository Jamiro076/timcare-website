'use client';

import { motion } from 'framer-motion';
import Link from 'next/link';

interface AnimatedButtonProps {
  href: string;
  children: React.ReactNode;
  variant?: 'primary' | 'secondary';
  className?: string;
}

export default function AnimatedButton({
  href,
  children,
  variant = 'primary',
  className = '',
}: AnimatedButtonProps) {
  const baseClasses = 'px-8 py-3 rounded-lg font-medium text-center transition-colors shadow-sm';
  const variantClasses = variant === 'primary'
    ? 'bg-warm-500 text-white hover:bg-warm-600'
    : 'bg-white text-warm-600 border-2 border-warm-500 hover:bg-warm-50';

  return (
    <motion.div
      whileHover={{ scale: 1.02 }}
      whileTap={{ scale: 0.98 }}
      transition={{ duration: 0.2, ease: 'easeOut' }}
    >
      <Link
        href={href}
        className={`${baseClasses} ${variantClasses} ${className}`}
      >
        {children}
      </Link>
    </motion.div>
  );
}

