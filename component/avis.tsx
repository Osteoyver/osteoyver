"use client";

import Card from './card';
import { FaGoogle } from "react-icons/fa";

export default function Avis() {
  // https://elfsight.com/google-reviews-widget/
  const iconGoogle = (
      <FaGoogle className='w-14 h-14 fill-[#ae6e65] text-[#ae6e65]'/>
  );

  return (
    <div className='flex self-center'>
      <Card icon={iconGoogle} title="Avis Google">
        Bientôt disponible
      </Card>
    </div>
  );
}