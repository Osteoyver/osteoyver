'use client'

import Step from './step';
import Card from './card';

export default function Seance() {
  return (
    <div className="flex flex-col items-center gap-2">
        <h2 className='font-bold lg:text-xl xl:text-2xl'>Déroulé d&apos;une séance</h2>

        <p>Une consultation dure entre 30 et 45 minutes : un créneau de 45 minutes vous est réservé.</p>

        <div className='grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-2 xl:grid-cols-2 xl:w-1/2 gap-4'>
          <Step num={1} title="L&apos;accueil et l&apos;échange (anamnèse)">
            <p>
              Nous faisons le point ensemble : motif de consultation,
              ancienneté de la douleur, antécédents médicaux et chirurgicaux, traitements, mode de vie,
              activité professionnelle et sportive. Pensez à apporter vos examens récents (radios, IRM,
              comptes rendus) si vous en avez.
            </p>
          </Step>

          <Step num={2} title='Le bilan ostéopathique'>
            <p>
              Des tests orthopédiques et neurologiques simples me permettent
              d&apos;abord de vérifier que votre situation relève bien de l&apos;ostéopathie. J&apos;observe ensuite votre
              posture et je teste la mobilité de votre corps, du plus global au plus précis. Je cherche les liens
              entre la zone douloureuse et le reste du corps : articulations, muscles, ligaments, innervation,
              vascularisation, viscères, posture.
            </p>
          </Step>

          <Step num={3} title='Le traitement'>
            <p>
              J&apos;utilise des techniques manuelles adaptées à vous et à votre douleur : techniques
              structurelles, tissulaires et mobilisations douces. Lors d&apos;une technique structurelle, le but n&apos;est
              pas d&apos;entendre un « craquement » : c&apos;est la précision du geste qui fait son efficacité, pas le bruit.
              Aucune technique n&apos;est réalisée sans votre accord. Je vous explique ce que je fais au fur et à
              mesure, et j&apos;adapte selon votre ressenti.
            </p>
          </Step>

          <Step num={4} title='Les conseils et la suite'>
            <p>
              En fin de séance, je vous explique ce que j&apos;ai constaté et je vous donne
              des conseils personnalisés et, si besoin, des exercices simples à refaire chez vous (mobilité,
              respiration, postures de travail, reprise d&apos;activité). Nous voyons ensemble si une nouvelle
              séance est utile, et à quelle échéance et s&apos;il est nécessaire de travailler en pluridisciplinarité.
            </p>
          </Step>

          <Step num={5} title='Après la séance'>
            <p>
              Une légère fatigue ou des courbatures peuvent apparaître dans les 24 à 48
              heures : c&apos;est normal. Évitez les efforts intenses le jour même et hydratez-vous bien.
            </p>
          </Step>
        </div>

        <div className='flex self-center xl:w-1/2'>
          <Card title="Bon à savoir">
            <p>
              - Prévoyez une tenue confortable ; la consultation se fait généralement en sous-vêtements, ou en 
              brassière et short si vous préférez.
            </p>

            <p>
              - Cabinet en rez-de-chaussée avec parking gratuit, rendez-vous sur Doctolib. En cas de retard, la
              séance se termine à l&apos;heure prévue pour ne pas décaler les patients suivants; au-delà de 15
              minutes de retard, elle ne peut pas être assurée.
            </p>
          </Card>
        </div>
    </div>
  );
}