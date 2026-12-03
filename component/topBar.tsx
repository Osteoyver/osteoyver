'use client'

import Image from "next/image";
import Link from 'next/link';

export default function TopBar() {
  return (
    <div className="sticky top-0 z-50 flex flex-row items-center justify-between py-4 w-full border-b border-b-white bg-[#ae6e65]">
        {/* Doctolib */}
        <Link
            className="underline ml-2 mr-2"
            href="https://www.doctolib.fr/osteopathe/saint-georges-des-groseillers/eva-yver"
        >
            <Image
                className="self-center"
                src="/qr-code.svg"
                alt="QR Code"
                width={50}
                height={20}
                priority
            />
        </Link>

        {/* Horaires */}
        <div className="text-xs xl:text-xl">
            <p>Lun-Ven : 09h45-13h45, 15h30-19h</p>
            <p>Sam : 09h00-13h</p>
            <a href="tel:+33608318073" className="underline">06.08.31.80.73</a>
        </div>
        
    </div>
  );
}