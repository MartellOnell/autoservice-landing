import React from 'react';

interface LogoProps {
  className?: string;
}

export const Logo: React.FC<LogoProps> = ({ className = '' }) => {
  return (
    <a href="#top" className={`logo ${className}`}>
      <img
        src="/assets/icons/I84-14-84-4.svg"
        alt="AutoService emblem"
        width={44}
        height={44}
        className="logo__emblem"
      />
      <span className="logo__text">
        <span className="logo__wordmark">
          <span className="logo__wordmark-auto">AUTO</span>
          <span className="logo__wordmark-service">SERVICE</span>
        </span>
        <span className="logo__subtitle">ТЕХЦЕНТР · СТО</span>
      </span>
    </a>
  );
};
