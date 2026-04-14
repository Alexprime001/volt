import React from 'react';
import { cn } from '@/src/lib/utils';

interface SectionHeadingProps {
  label?: string;
  title: string;
  subtitle?: string;
  centered?: boolean;
  light?: boolean;
  className?: string;
}

export const SectionHeading: React.FC<SectionHeadingProps> = ({
  label,
  title,
  subtitle,
  centered = false,
  light = false,
  className,
}) => {
  return (
    <div className={cn(
      "mb-12 space-y-4",
      centered ? "text-center" : "text-left",
      className
    )}>
      {label && (
        <div className={cn(
          "flex items-center gap-3 text-[11px] font-bold uppercase tracking-[0.2em]",
          centered ? "justify-center" : "justify-start",
          light ? "text-red" : "text-red"
        )}>
          <span className="w-1 h-5 bg-red" />
          {label}
        </div>
      )}
      <h2 className={cn(
        "text-4xl md:text-5xl font-extrabold leading-tight",
        light ? "text-white" : "text-black"
      )}>
        {title}
      </h2>
      {subtitle && (
        <p className={cn(
          "text-lg max-w-2xl",
          centered ? "mx-auto" : "",
          light ? "text-gray-400" : "text-gray-600"
        )}>
          {subtitle}
        </p>
      )}
      <div className={cn(
        "w-16 h-1 bg-red mt-6",
        centered ? "mx-auto" : ""
      )} />
    </div>
  );
};
