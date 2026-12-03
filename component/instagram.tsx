"use client";

import Card from './card';
import { FaInstagram } from "react-icons/fa";

export default function Instagram() {
  // https://elfsight.com/ - Elfsight Instagram Feed

  const iconInstagram = (
      <FaInstagram className='w-14 h-14 fill-[#ae6e65] text-[#ae6e65]'/>
  );

  return (
    <div className='flex self-center'>
      <Card icon={iconInstagram} title="Nouveautées Instagram">
        Bientôt disponible
      </Card>
    </div>
  );
}