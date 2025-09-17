import { motion } from 'motion/react';
import orangeLogo from 'figma:asset/38a1a811321c380163ef4667a2454a1b0193c7fb.png';

interface NafaVerseLogoProps {
  size?: 'sm' | 'md' | 'lg';
  animated?: boolean;
}

export function NafaVerseLogo({ size = 'md', animated = false }: NafaVerseLogoProps) {
  const sizeClasses = {
    sm: 'w-8 h-8',
    md: 'w-12 h-12', 
    lg: 'w-16 h-16'
  };

  const LogoSVG = () => (
    <img 
      src={orangeLogo} 
      alt="NafaVerse Logo" 
      className={`${sizeClasses[size]} object-contain`}
    />
  );

  if (animated) {
    return (
      <motion.div
        initial={{ scale: 0, rotate: -180 }}
        animate={{ scale: 1, rotate: 0 }}
        transition={{ 
          type: "spring", 
          stiffness: 260, 
          damping: 20,
          duration: 0.8 
        }}
        whileHover={{ 
          scale: 1.1,
          rotate: 5,
          transition: { duration: 0.2 }
        }}
      >
        <LogoSVG />
      </motion.div>
    );
  }

  return <LogoSVG />;
}