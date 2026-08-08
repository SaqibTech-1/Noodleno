import React from 'react';

interface LogoProps {
  className?: string;
  showTagline?: boolean;
  size?: 'sm' | 'md' | 'lg' | 'xl';
  variant?: 'gold' | 'white' | 'dark';
}

export const NoodlenoLogo: React.FC<LogoProps> = ({
  className = '',
  showTagline = false,
  size = 'md',
  variant = 'gold',
}) => {
  const sizeMap = {
    sm: 48,
    md: 64,
    lg: 80,
    xl: 96,
  };

  const dim = sizeMap[size];

  return (
    <div className={`inline-flex flex-row items-center gap-4 ${className}`}>
      <img
        src="public/Assets/Logo/Noodleno-Logo.png"
        alt="Noodleno Logo"
        width={dim}
        height={dim}
        className="object-contain"
      />
      {showTagline && (
        // <span className="font-inter font-light tracking-[0.25em] text-[#E6C280] uppercase mt-1 text-[10px]">
        //   Noodleno
        // </span>
        <span className="font-inter font-light tracking-[0.25em] text-[#E6C280] uppercase mt-1 text-[10px]">
          WOK.NOODLES.RICE
        </span>
      )}
    </div>
  );
};
