import React from 'react';

export function TechCareBrandMark({ className = 'h-9 w-auto' }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 212 48"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      {/* Geometric layered diagnostic emblem */}
      <path
        d="M23.5 6L38.5 14.66V32L23.5 40.66L8.5 32V14.66L23.5 6Z"
        fill="#01F0D0"
      />
      <path
        d="M23.5 13L32.5 18.2V28.6L23.5 33.8L14.5 28.6V18.2L23.5 13Z"
        fill="#072635"
      />
      <path
        d="M17.5 23.4H20.8L22.3 19.8L24.7 26.8L26.3 23.4H29.5"
        stroke="#01F0D0"
        strokeWidth="2.1"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <text
        x="49"
        y="32"
        fill="#072635"
        fontFamily="Manrope, sans-serif"
        fontSize="24"
        fontWeight="800"
        letterSpacing="-0.03em"
      >
        Tech.Care
      </text>
    </svg>
  );
}

export function LungsIcon({ className = 'w-24 h-24' }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 96 96"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      <circle cx="48" cy="48" r="48" fill="#FFFFFF" />
      {/* Trachea */}
      <path
        d="M48 22V41"
        stroke="#072635"
        strokeWidth="3.2"
        strokeLinecap="round"
      />
      <path
        d="M48 39L39 46M48 39L57 46"
        stroke="#072635"
        strokeWidth="2.8"
        strokeLinecap="round"
      />
      {/* Left lung */}
      <path
        d="M41 34C33 34 25 43 24 55C23.4 61.5 26 68 32 68C37.5 68 42 64.5 42 58.5V36C42 34.8 41.6 34 41 34Z"
        fill="#D6EEF8"
        stroke="#072635"
        strokeWidth="2.5"
        strokeLinejoin="round"
      />
      {/* Right lung */}
      <path
        d="M55 34C63 34 71 43 72 55C72.6 61.5 70 68 64 68C58.5 68 54 64.5 54 58.5V36C54 34.8 54.4 34 55 34Z"
        fill="#D6EEF8"
        stroke="#072635"
        strokeWidth="2.5"
        strokeLinejoin="round"
      />
      {/* Bronchioles */}
      <path
        d="M39 46L33 52M36 49L35 56M57 46L63 52M60 49L61 56"
        stroke="#3688AA"
        strokeWidth="2"
        strokeLinecap="round"
      />
    </svg>
  );
}

export function ThermometerIcon({ className = 'w-24 h-24' }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 96 96"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      <circle cx="48" cy="48" r="48" fill="#FFFFFF" />
      {/* Outer thermometer body */}
      <path
        d="M48 22C44.686 22 42 24.686 42 28V52.535C39.585 54.374 38 57.295 38 60.583C38 66.106 42.477 70.583 48 70.583C53.523 70.583 58 66.106 58 60.583C58 57.295 56.415 54.374 54 52.535V28C54 24.686 51.314 22 48 22Z"
        fill="#FFF3F4"
        stroke="#072635"
        strokeWidth="2.5"
      />
      {/* Mercury column & bulb */}
      <circle cx="48" cy="60.5" r="5.5" fill="#E85368" />
      <path
        d="M48 36V58"
        stroke="#E85368"
        strokeWidth="4"
        strokeLinecap="round"
      />
      {/* Measurement ticks */}
      <path
        d="M57 31H61M57 37H60M57 43H61M57 49H60"
        stroke="#072635"
        strokeWidth="2.2"
        strokeLinecap="round"
      />
    </svg>
  );
}

export function HeartBpmIcon({ className = 'w-24 h-24' }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 96 96"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      <circle cx="48" cy="48" r="48" fill="#FFFFFF" />
      {/* Heart silhouette */}
      <path
        d="M48 69C48 69 24 54.6 24 38.8C24 31.4 29.8 26 36.8 26C41.5 26 45.7 28.5 48 32.3C50.3 28.5 54.5 26 59.2 26C66.2 26 72 31.4 72 38.8C72 54.6 48 69 48 69Z"
        fill="#FFD4E4"
        stroke="#072635"
        strokeWidth="2.5"
        strokeLinejoin="round"
      />
      {/* ECG pulse trace */}
      <path
        d="M31 46H38.5L42 38.5L46.5 53.5L51 42.5L54 46H65"
        stroke="#D93D76"
        strokeWidth="2.6"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export function TriangleIndicator({ direction }: { direction: 'up' | 'down' }) {
  if (direction === 'up') {
    return (
      <svg width="10" height="6" viewBox="0 0 10 6" fill="none" aria-hidden="true">
        <path d="M5 0L10 6H0L5 0Z" fill="#072635" />
      </svg>
    );
  }
  return (
    <svg width="10" height="6" viewBox="0 0 10 6" fill="none" aria-hidden="true">
      <path d="M5 6L0 0H10L5 6Z" fill="#072635" />
    </svg>
  );
}
