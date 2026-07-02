import React from 'react';
import { AlertCircle } from 'lucide-react';

interface BarrierChipProps {
  text: string;
  id?: string;
  key?: any;
}

export default function BarrierChip({ text, id }: BarrierChipProps) {
  return (
    <span
      id={id || `barrier-chip-${text.replace(/\s+/g, '-').toLowerCase()}`}
      className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md text-[11px] font-extrabold bg-[#FFE500] text-black border-2 border-black shadow-[2px_2px_0px_rgba(0,0,0,1)] transition-transform hover:-translate-y-0.5"
    >
      <AlertCircle className="w-3.5 h-3.5 text-black stroke-[3.5px] shrink-0" />
      <span className="truncate">{text}</span>
    </span>
  );
}
