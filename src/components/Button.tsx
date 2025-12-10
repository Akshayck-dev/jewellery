import { motion } from 'framer-motion';

interface ButtonProps {
  variant?: 'primary' | 'ghost';
  children: React.ReactNode;
  className?: string;
  onClick?: () => void;
  type?: 'button' | 'submit' | 'reset';
  disabled?: boolean;
}

export function Button({ variant = 'primary', children, className = '', onClick, type = 'button', disabled }: ButtonProps) {
  const baseStyles = 'px-8 h-14 font-body font-medium transition-all duration-luxury ease-luxury focus:outline-hidden focus:ring-2 focus:ring-gold focus:ring-offset-2 focus:ring-offset-background';
  
  const variantStyles = {
    primary: 'bg-gold text-background hover:bg-gold/90 hover:shadow-gold-glow',
    ghost: 'border-2 border-gold text-gold hover:bg-gold/10'
  };

  return (
    <motion.button
      whileHover={{ scale: 1.02 }}
      whileTap={{ scale: 0.98 }}
      className={`${baseStyles} ${variantStyles[variant]} ${className}`}
      onClick={onClick}
      type={type}
      disabled={disabled}
    >
      {children}
    </motion.button>
  );
}