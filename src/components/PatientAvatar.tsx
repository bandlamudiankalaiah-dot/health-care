import { useState } from 'react';

interface PatientAvatarProps {
  src?: string;
  name: string;
  sizeClass?: string;
}

function getInitials(name: string): string {
  const parts = name.trim().split(/\s+/);
  if (parts.length === 0) return '?';
  if (parts.length === 1) return parts[0].slice(0, 2).toUpperCase();
  return `${parts[0][0]}${parts[parts.length - 1][0]}`.toUpperCase();
}

export function PatientAvatar({
  src,
  name,
  sizeClass = 'w-12 h-12',
}: PatientAvatarProps) {
  const [imgFailed, setImgFailed] = useState(false);

  if (src && !imgFailed) {
    return (
      <img
        src={src}
        alt={name}
        referrerPolicy="no-referrer"
        onError={() => setImgFailed(true)}
        className={`${sizeClass} rounded-full object-cover shrink-0 bg-[#E3E4E6]`}
      />
    );
  }

  return (
    <div
      aria-label={name}
      className={`${sizeClass} rounded-full shrink-0 bg-[#D8FCF7] text-[#072635] font-bold text-sm flex items-center justify-center select-none border border-[#EDEDED]`}
    >
      {getInitials(name)}
    </div>
  );
}
