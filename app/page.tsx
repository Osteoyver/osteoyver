import Image from "next/image";
import Link from 'next/link';
import { FaEuroSign } from "react-icons/fa";
import TopBar from '../component/topBar';
import Presentation from '../component/presentation';
import Seance from '../component/seance';
import Population from '../component/populations';
import Cabinet from '../component/cabinet';
import Card from '../component/card';
import Avis from '../component/avis';
import Instagram from '../component/instagram';

export default function Home() {
  const iconTarif = (
      <FaEuroSign className='w-14 h-14 fill-[#ae6e65] text-[#ae6e65]'/>
  );

  return (
    <main className="mx-4 flex flex-col gap-6">
      <TopBar />

      <Presentation />

      <Seance />
      
      <Population />

      <div className='flex self-center xl:w-1/2'>
        <Card icon={iconTarif} title="Tarifs et remboursement">
          <div className="flex flex-col gap-2 w-full">
            <div className="flex flex-row gap-2 justify-between w-full">
                <span>Consultation d&apos;ostéopathie</span>
                <span className="font-bold min-w-fit">55 €</span>
            </div>

            <div className="flex flex-row gap-2 justify-between w-full">
                <span>Consultation d&apos;ostéopathie en pédiatrie et périnatalité (0 à 12 ans + femme enceinte)</span>
                <span className="font-bold min-w-fit">45 €</span>
            </div>

            <p>
              Paiement par chèque, espèces ou virement (carte bancaire et carte Vitale non acceptées).
            </p>

            <p>
              Les séances ne sont pas remboursées par l&apos;Assurance maladie, mais de nombreuses mutuelles en
              prennent une partie en charge.
            </p>

            <p>Une facture vous est remise à chaque consultation.</p>
          </div>
        </Card>
      </div>

      <Cabinet />

      <Avis />

      <Instagram />
    </main>
  );
}