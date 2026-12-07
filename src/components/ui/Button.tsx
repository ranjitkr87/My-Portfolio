import React from 'react';

export interface ButtonProps {
  children: React.ReactNode;
  variant?: 'primary' | 'outline' | 'ghost' | 'paper-black';
  href?: string;
  type?: 'button' | 'submit' | 'reset';
  className?: string;
  onClick?: () => void;
  external?: boolean;
}

export const Button: React.FC<ButtonProps> = ({
  children,
  variant = 'primary',
  href,
  type = 'button',
  className = '',
  onClick,
  external = false,
}) => {
  const baseClasses =
    'inline-flex items-center justify-center text-sm font-semibold tracking-tight transition-all duration-200 min-h-[46px] select-none cursor-pointer';

  let variantClasses = '';
  switch (variant) {
    case 'primary':
      variantClasses =
        'rounded-full bg-[#2447E5] text-[#FAF8F4] px-7 py-3 hover:bg-[#1B38BD] shadow-sm shadow-[#2447E5]/20';
      break;
    case 'outline':
      variantClasses =
        'rounded-full bg-transparent border border-[#8C867C] text-[#16181D] px-7 py-3 hover:border-[#16181D] hover:bg-[#F2EDE4]';
      break;
    case 'paper-black':
      variantClasses =
        'rounded-full bg-[#121622] text-[#FAF8F4] px-7 py-3 hover:bg-[#2447E5]';
      break;
    case 'ghost':
      variantClasses =
        'bg-transparent text-[#16181D] p-0 hover:text-[#2447E5] border-0';
      break;
  }

  const combinedClasses = `${baseClasses} ${variantClasses} ${className}`.trim();

  if (href) {
    return (
      <a
        href={href}
        className={combinedClasses}
        onClick={onClick}
        {...(external
          ? { target: '_blank', rel: 'noopener noreferrer' }
          : {})}
      >
        {children}
      </a>
    );
  }

  return (
    <button type={type} className={combinedClasses} onClick={onClick}>
      {children}
    </button>
  );
};
