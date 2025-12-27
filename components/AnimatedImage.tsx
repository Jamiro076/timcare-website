'use client';

import { motion } from 'framer-motion';
import Image from 'next/image';

interface AnimatedImageProps {
  src: string;
  alt: string;
  fill?: boolean;
  width?: number;
  height?: number;
  className?: string;
  priority?: boolean;
}

export default function AnimatedImage({
  src,
  alt,
  fill,
  width,
  height,
  className = '',
  priority = false,
}: AnimatedImageProps) {
  return (
    <motion.div
      className={fill ? 'relative' : ''}
      whileHover={{ scale: 1.03 }}
      transition={{ duration: 0.3, ease: 'easeOut' }}
      style={fill ? { width: '100%', height: '100%' } : undefined}
    >
      <motion.div
        className={fill ? 'relative w-full h-full' : ''}
        whileHover={{ boxShadow: '0 10px 25px -5px rgba(0, 0, 0, 0.1), 0 8px 10px -6px rgba(0, 0, 0, 0.1)' }}
        transition={{ duration: 0.3 }}
      >
        {fill ? (
          <Image
            src={src}
            alt={alt}
            fill
            className={`object-cover ${className}`}
            priority={priority}
          />
        ) : (
          <Image
            src={src}
            alt={alt}
            width={width}
            height={height}
            className={className}
            priority={priority}
          />
        )}
      </motion.div>
    </motion.div>
  );
}

