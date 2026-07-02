import React from 'react';
import { CheckCircle2, HelpCircle } from 'lucide-react';

interface VerifiedBadgeProps {
  verified: boolean;
  id?: string;
}

export default function VerifiedBadge({ verified, id }: VerifiedBadgeProps) {
  if (verified) {
    return (
      <span
        id={id || "verified-badge-true"}
        className="inline-flex items-center gap-1.5 px-3 py-1 rounded-md text-xs font-black bg-[#00E575] text-black border-2 border-black shadow-[2px_2px_0px_rgba(0,0,0,1)] uppercase tracking-wider"
      >
        <CheckCircle2 className="w-3.5 h-3.5 text-black stroke-[3px]" />
        Verified Story
      </span>
    );
  }

  return (
    <span
      id={id || "verified-badge-false"}
      className="inline-flex items-center gap-1.5 px-3 py-1 rounded-md text-xs font-black bg-neutral-200 text-black border-2 border-black shadow-[2px_2px_0px_rgba(0,0,0,1)] uppercase tracking-wider"
    >
      <HelpCircle className="w-3.5 h-3.5 text-neutral-800 stroke-[3px]" />
      Illustrative
    </span>
  );
}
