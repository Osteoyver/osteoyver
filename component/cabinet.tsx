"use client";

import Image from "next/image";
import { useEffect, useState } from "react";

const slides = [
  {
    image: "/sda.jpg",
    title: "Salle d'attente",
  },
  {
    image: "/cabinet_int1.jpg",
    title: "Salle de consultation 1",
  },
  {
    image: "/cabinet_int2.jpg",
    title: "Salle de consultation 2",
  },
  {
    image: "/cabinet_ext.jpg",
    title: "Cabinet",
  },
];

export default function Cabinet() {
  const [current, setCurrent] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrent((prev) => (prev + 1) % slides.length);
    }, 5000);

    return () => clearInterval(interval);
  }, []);

  return (
    <>
      <section className="relative h-[60vh] overflow-hidden">
        {/* Images */}
        {slides.map((slide, index) => (
          <div
            key={index}
            className={`absolute inset-0 transition-opacity duration-1000 ${
              current === index ? "opacity-100" : "opacity-0"
            }`}
          >
            <Image
              src={slide.image}
              alt={slide.title}
              fill
              priority={index === 0}
              className="object-cover"
            />

            {/* Overlay */}
            <div className="absolute inset-0 bg-black/40" />
          </div>
        ))}

        {/* Contenu */}
        <div className="relative z-10 flex flex-col h-full items-center justify-center px-6 text-white text-center">
          <div className="relative z-10 flex mt-4 items-center justify-center px-6">
            <div className="max-w-3xl rounded-xl bg-black/30 p-6 backdrop-blur-xs">
              <h1 className="mb-4 text-lg sm:text-xl lg:text-2xl xl:text-4xl font-bold text-white">
                Le cabinet
              </h1>

              <p className="text-white text-xs sm:text-sm lg:text-lg xl:text-xl">
                2 Rue de Gaspré
                61100 Saint-Georges-des-Groseillers
              </p>
            </div>
          </div>
        </div>

        {/* Indicateurs */}
        <div className="absolute bottom-6 left-1/2 z-10 flex -translate-x-1/2 gap-2">
          {slides.map((_, index) => (
            <button
              key={index}
              type="button"
              onClick={() => setCurrent(index)}
              className={`h-3 w-3 rounded-full ${
                current === index
                  ? "bg-white"
                  : "bg-white/50"
              }`}
            />
          ))}
        </div>
      </section>

      <div className="w-full overflow-hidden rounded-xl shadow-lg">
        <iframe 
          title="Localisation du cabinet"
          src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d2630.438549735242!2d-0.5729738999999999!3d48.7544209!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x480a29a1340b672b%3A0xc7cca18d576db33c!2s2%20Rue%20de%20Gaspr%C3%A9%2C%2061100%20Saint-Georges-des-Groseillers!5e0!3m2!1sfr!2sfr!4v1795613523359!5m2!1sfr!2sfr"
          width="100%"
          height="400"
          loading="lazy"
          allowFullScreen
          className="border-0"
        />
      </div>
    </>
  );
}