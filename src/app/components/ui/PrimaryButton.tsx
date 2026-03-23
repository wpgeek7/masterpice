import { motion } from 'motion/react';
import { ReactNode } from 'react';

interface PrimaryButtonProps {
  children: ReactNode;
  variant?: 'filled' | 'outline';
  href?: string;
  onClick?: () => void;
  type?: 'button' | 'submit';
  className?: string;
  icon?: ReactNode;
}

export function PrimaryButton({ 
  children, 
  variant = 'filled', 
  href, 
  onClick, 
  type = 'button',
  className = '',
  icon
}: PrimaryButtonProps) {
  const baseStyles = {
    fontFamily: "'Montserrat', sans-serif",
    fontWeight: 600,
    fontSize: '13px',
    letterSpacing: '0.15em',
    textTransform: 'uppercase' as const,
  };

  const variantStyles = variant === 'filled' 
    ? 'bg-[#c9a88a] text-white border border-[#c9a88a]'
    : 'bg-[#c9a88a] text-white border border-[#c9a88a]';

  const shadowStyle = '0 4px 12px rgba(201, 168, 138, 0.15)';
  const hoverShadowStyle = '0 16px 40px rgba(201, 168, 138, 0.3)';

  const combinedClassName = `inline-flex items-center justify-center gap-3 px-10 py-4 rounded-full transition-all duration-300 ${variantStyles} ${className}`;

  const content = (
    <>
      {icon && icon}
      <span>{children}</span>
    </>
  );

  if (href) {
    return (
      <motion.a
        href={href}
        className={combinedClassName}
        style={{ ...baseStyles, boxShadow: shadowStyle }}
        whileHover={{ 
          y: -8,
          boxShadow: hoverShadowStyle
        }}
        transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
        onMouseEnter={(e) => {
          e.currentTarget.style.transform = 'translateY(-8px)';
          e.currentTarget.style.boxShadow = hoverShadowStyle;
        }}
        onMouseLeave={(e) => {
          e.currentTarget.style.transform = 'translateY(0)';
          e.currentTarget.style.boxShadow = shadowStyle;
        }}
      >
        {content}
      </motion.a>
    );
  }

  return (
    <motion.button
      type={type}
      onClick={onClick}
      className={combinedClassName}
      style={{ ...baseStyles, boxShadow: shadowStyle }}
      whileHover={{ 
        y: -8,
        boxShadow: hoverShadowStyle
      }}
      transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
      onMouseEnter={(e) => {
        e.currentTarget.style.transform = 'translateY(-8px)';
        e.currentTarget.style.boxShadow = hoverShadowStyle;
      }}
      onMouseLeave={(e) => {
        e.currentTarget.style.transform = 'translateY(0)';
        e.currentTarget.style.boxShadow = shadowStyle;
      }}
    >
      {content}
    </motion.button>
  );
}