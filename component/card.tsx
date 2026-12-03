'use client'

import { ReactNode } from "react";

// TODO - Props
interface StepProps {
  icon?: ReactNode;
  title?: string;
  children: ReactNode;
}

export default function Step({
  icon,
  title,
  children,
}: StepProps) {
  return (
    <div className="flex flex-col p-2 gap-2 bg-white text-[#ae6e65] rounded-sm">
      {/* Titre */}
      <h4 className="self-center font-bold">{title}</h4>

      <div className="flex flex-row gap-2 items-center">
        {/* Icon */}
        <div className="flex items-center">
          {icon}
        </div>

        {/* Contenu */}
        <div className="text-sm w-full">{children}</div>
      </div>
    </div>
  );
}