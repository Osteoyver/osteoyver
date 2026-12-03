import Image from "next/image";
import Link from 'next/link';
import { FaHardHat, FaCalendarAlt, FaClock, FaMapMarkerAlt } from 'react-icons/fa';

export default function Construction() {
  return (
    <div className="min-h-screen bg-[#ae6e65] flex flex-col items-center justify-center text-white px-6 font-sans">
      {/* Titre avec casques */}
      <div className="flex items-center mb-6 text-3xl font-bold">
        <FaHardHat className="mr-4 text-yellow-500" />
        <h1 className="text-center">Site en cours de construction...</h1>
        <FaHardHat className="ml-4 text-yellow-500" />
      </div>

      <div className="flex items-center gap-24">
        {/* Image illustrative */}
        <Image
          className="mt-12 mb-12 rounded-full"
          src="/pro.jpg"
          alt="Votre professionelle"
          width={180}
          height={38}
          priority
        />

        <Image
          className="self-center"
          src="/qr-code.svg"
          alt="QR Code"
          width={180}
          height={38}
          priority
        />
      </div>

      {/* Blocs d'information */}
      <div className="flex gap-6 justify-center text-[#ae6e65] fade-in-up">
        {/* Bloc 1 */}
        <div className="bg-white px-6 py-4 rounded-lg shadow-md hover:scale-105 transition max-w-sm w-full fade-in-up flex flex-col">
          <div className="flex items-center gap-2 mb-2 text-lg font-bold">
            <FaCalendarAlt />
            <h2>Prendre rendez-vous</h2>
          </div>
          <p>
            Doctolib :
            <Link
              className="underline ml-2 mr-2"
              href="https://www.doctolib.fr/osteopathe/saint-georges-des-groseillers/eva-yver"
            >
              YVER Eva
            </Link>
            <br />
            ou scannez le QR Code ci-dessus !
            <br />
            Tél : 06.08.31.80.73
          </p>
        </div>

        {/* Bloc 2 */}
        <div className="bg-white px-6 py-4 rounded-lg shadow-md hover:scale-105 transition max-w-sm w-full fade-in-up">
          <div className="flex items-center gap-2 mb-2 text-lg font-bold">
            <FaClock />
            <h2>Horaires</h2>
          </div>
          <p>
            Du lundi au vendredi : 10h - 20h30
            <br />
            Samedi : 8h - 14h
          </p>
        </div>

        {/* Bloc 3 */}
        <div className="bg-white px-6 py-4 rounded-lg shadow-md hover:scale-105 transition max-w-sm w-full fade-in-up">
          <div className="flex items-center gap-2 mb-2 text-lg font-bold">
            <FaMapMarkerAlt />
            <h2>Adresse</h2>
          </div>
          <p>
            2 rue de Gaspré
            <br />
            61100 Saint-Georges-des-Groseillers, France
          </p>
        </div>
      </div>
    </div>
  );
}