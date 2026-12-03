'use client'

import Card from './card';
import { FaBaby } from 'react-icons/fa';
import { FaPersonPregnant, FaPersonCane  } from "react-icons/fa6";
import { TbMoodKid } from "react-icons/tb";
import { FcSportsMode } from "react-icons/fc";
import { MdOutlineSportsHandball } from "react-icons/md";
import { BsPersonArmsUp } from "react-icons/bs";

export default function Population() {
  const iconBaby = (
    <FaBaby className='w-14 h-14 fill-[#ae6e65]'/>
  );

  const iconPersonPregnant = (
    <FaPersonPregnant className='w-14 h-14 fill-[#ae6e65]'/>
  );

  const iconMoodKid = (
    <TbMoodKid className='w-14 h-14 text-[#ae6e65]'/>
  );

  const iconSportsMode = (
    <MdOutlineSportsHandball className='w-14 h-14 fill-[#ae6e65]'/>
  );

  const iconPersonSenior = (
    <>
      <BsPersonArmsUp className='w-14 h-14 fill-[#ae6e65]'/>
      <FaPersonCane className='w-14 h-14 fill-[#ae6e65]'/>
    </>
  );

  return (
    <div className="flex flex-col items-center gap-2">
        <h2 className='font-bold lg:text-xl xl:text-2xl'>Quand venir me consulter ?</h2>

        <div className='grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-2 xl:grid-cols-2 xl:w-1/2 gap-4'>
          <Card icon={iconBaby} title='Nourrissons'>
            <p>
              La naissance est une étape intense pour le corps du bébé. L'ostéopathie peut l'aider à se sentir mieux
              dans son corps grâce à des techniques très douces, adaptées à sa taille et à sa sensibilité. Les bilans post
              naissance sans motifs de consultation urgents est généralement recommandée vers les 3sem de vie du
              nourrisson.
            </p>

            <br />

            <p className='underline'>Motifs fréquents de consultation :</p>

            <ul className='indent-2 list-disc list-inside'>
              <li>inconfort digestif, régurgitations, coliques ;</li>
              <li>difficultés de succion ou d'allaitement ;</li>
              <li>tête plate (plagiocéphalie) ou préférence pour tourner la tête d'un côté ;</li>
              <li>pleurs inexpliqués, sommeil agité ;</li>
              <li>bilan après une naissance difficile (césarienne, forceps, ventouse, accouchement long).</li>
            </ul>

            <br />

            <p>La séance se déroule en présence d'un parent, au rythme du bébé : pause tétée ou câlin si besoin.</p>
          </Card>

          <Card icon={iconPersonPregnant} title='Femmes enceintes'>
            <p>
              Pendant la grossesse, le corps change vite : prise de poids, modification de la posture, relâchement des
              ligaments. Ces adaptations peuvent provoquer des inconforts. L'ostéopathie vous accompagne à chaque
              trimestre, avec des positions adaptées à votre confort.
            </p>

            <br />

            <p className='underline'>Motifs fréquents de consultation :</p>

            <ul className='indent-2 list-disc list-inside'>
              <li>douleurs lombaires, du bassin, sciatalgies ;</li>
              <li>douleurs costales, difficultés à respirer ;</li>
              <li>jambes lourdes, reflux, troubles digestifs ;</li>
              <li>préparation du bassin à l'accouchement ;</li>
              <li>suivi après l'accouchement (post-partum), y compris après une césarienne.</li>
            </ul>

            <br />

            <p>L'ostéopathie complète le suivi de votre sage-femme ou de votre gynécologue, sans le remplacer.</p>
          </Card>

          <Card icon={iconMoodKid} title='Enfants et adolescents'>
            <p>
              Chutes, croissance, cartable, sport, écrans : le corps des enfants et des ados est très sollicité.
              L'ostéopathie les aide à accompagner ces changements et à rester à l'aise dans leur corps.
            </p>

            <br />

            <p className='underline'>Motifs fréquents de consultation :</p>

            <ul className='indent-2 list-disc list-inside'>
              <li>suites de chutes ou de petits traumatismes ;</li>
              <li>douleurs de croissance, douleurs de dos ou de genoux ;</li>
              <li>troubles posturaux, accompagnement d'un traitement orthodontique ;</li>
              <li>maux de tête, tensions liées au stress ou aux examens ;</li>
              <li>gênes liées à la pratique sportive.</li>
            </ul>

            <br />

            <p>Les mineurs sont reçus en présence d'un parent ou d'un représentant légal.</p>
          </Card>

          <Card icon={iconSportsMode} title='Sportifs'>
            <p>
              Que vous soyez sportif loisir ou compétiteur, l'ostéopathie vous aide à préserver votre corps, à
              récupérer et à reprendre votre activité dans de bonnes conditions.
            </p>

            <br />

            <p className='underline'>Motifs fréquents de consultation :</p>

            <ul className='indent-2 list-disc list-inside'>
              <li>douleurs musculaires et articulaires, tendinopathies ;</li>
              <li>suites d'entorse ou de traumatisme, après avis médical si nécessaire ;</li>
              <li>préparation d'une compétition ou récupération après l'effort ;</li>
              <li>accompagnement d'une reprise sportive.</li>
            </ul>

            <br />

            <p>J'adapte mes conseils à votre discipline, votre volume d'entraînement et vos objectifs.</p>
          </Card>

          <Card icon={iconPersonSenior} title='Adultes et seniors'>
            <p>
              Travail sur écran, port de charges, stress, sédentarité ou avancée en âge : à chaque période de la vie, le
              corps s'adapte et accumule des tensions. L'ostéopathie vous aide à gagner en mobilité et en confort au
              quotidien.
            </p>

            <br />

            <p className='underline'>Motifs fréquents de consultation :</p>

            <ul className='indent-2 list-disc list-inside'>
              <li>douleurs de dos, de nuque, d'épaules ;</li>
              <li>maux de tête, troubles de la mâchoire ;</li>
              <li>raideurs articulaires, perte de mobilité ;</li>
              <li>
                troubles digestifs fonctionnels, règles douloureuses ; stress et surmenage (tensions, fatigue),
                avec un travail autour du diaphragme, de la respiration et de la mobilité ;
              </li>
              <li>troubles de l'équilibre et maintien de l'autonomie chez les seniors.</li>
            </ul>

            <br />

            <p>
              Avec les seniors, j'utilise des techniques douces, adaptées à la fragilité osseuse et articulaire. J'accueille
              également les personnes en situation de handicap, en adaptant l'installation et les techniques à chacun.
            </p>
          </Card>
        </div>
    </div>
  );
}