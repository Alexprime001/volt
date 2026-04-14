import React from 'react';
import { Zap } from 'lucide-react';
import { cn } from '@/src/lib/utils';

interface LogoProps {
  className?: string;
}

export const Logo: React.FC<LogoProps> = ({ className }) => {
  return (
    <div className={cn("flex items-center gap-2", className)}>
      <div className="bg-red p-1.5 rounded-sm">
        <Zap className="w-6 h-6 text-white fill-white" />
      </div>
      <div className="flex flex-col leading-none">
        <span className="font-heading font-extrabold text-2xl tracking-tighter text-white uppercase">Voltcom</span>
        <span className="font-heading font-bold text-[10px] tracking-[0.2em] text-red uppercase">Électricité</span>
      </div>
    </div>
  );
};
