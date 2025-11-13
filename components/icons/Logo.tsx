
import React from 'react';

export const Logo: React.FC<React.SVGProps<SVGSVGElement>> = (props) => (
  <svg viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg" {...props}>
    <circle cx="50" cy="50" r="45" stroke="white" strokeWidth="10"/>
    <path d="M15 85L85 15" stroke="white" strokeWidth="10" strokeLinecap="round"/>
    <rect x="25" y="45" width="40" height="10" fill="white"/>
    <path d="M68 45C68 40.0294 72.0294 36 77 36" stroke="white" strokeWidth="5" strokeLinecap="round"/>
    <path d="M72 45C72 37.8203 77.8203 32 85 32" stroke="white" strokeWidth="5" strokeLinecap="round"/>
    <rect x="58" y="45" width="2" height="10" fill="white"/>
    <rect x="63" y="45" width="2" height="10" fill="white"/>
  </svg>
);
