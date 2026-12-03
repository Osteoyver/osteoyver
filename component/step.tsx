'use client'

import { ReactNode } from "react";

// TODO - Props
interface StepProps {
  num: number;
  title: string;
  children: ReactNode;
}

export default function Step({
  num,
  title,
  children,
}: StepProps) {
  return (
    <div className="flex flex-col p-2 gap-2 bg-white text-[#ae6e65] rounded-sm">
      {/* Titre */}
      <div className="flex flex-row gap-2 items-center">
        <span className="h-5 w-5 font-bold rounded-full bg-[#ae6e65] text-white flex items-center justify-center">{num}</span>
        <h4>{title}</h4>
      </div>

      {/* Contenu */}
      <div className="text-sm">{children}</div>
    </div>
  );
}