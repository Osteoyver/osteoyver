'use client'

import Image from "next/image";
import Card from './card';
import { FcDiploma1 } from "react-icons/fc";

export default function Presentation() {
    const iconDiplome = (
        <FcDiploma1 className='w-14 h-14 fill-[#ae6e65] text-[#ae6e65]'/>
    );

    return (
        <div className="mt-6 mb-6 w-full flex flex-col gap-2">
            <h2 className='flex self-center font-bold lg:text-xl xl:text-2xl'>Qui je suis</h2>

            <div className="flex flex-row items-center justify-evenly gap-2 xl:w-1/2 self-center">
                <Image
                    className="rounded-full"
                    src="/pro.jpg"
                    alt="Votre professionelle"
                    width={100}
                    height={38}
                    priority
                />

                <div>
                    <p className="text-center text-xs sm:text-sm lg:text-lg xl:text-xl">
                        YVER Eva, Ostéopathe D.O
                    </p>
                    {/* <p className="text-xs text-center">
                        Diplôme d&apos;Ostéopathe (D.O.) - Institut d&apos;Ostéopathie de Rennes-Bretagne (IORB)
                    </p> */}
                    <p className="text-center mt-1 text-xs sm:text-sm lg:text-lg xl:text-xl">
                        RPPS n° 10111019195
                    </p>
                </div>
            </div>

            <p className="flex self-center xl:w-1/2 text-justify text-xs sm:text-sm lg:text-lg xl:text-xl">
                Je m&apos;appelle Eva Yver, je suis ostéopathe D.O. et je vous accueille dans mon cabinet à Saint-Georges-
                des-Groseillers, aux portes de Flers. Installée depuis 2025, je reçois à tous les âges de la vie :
                nourrissons, enfants, adolescents, adultes, sportifs, femmes enceintes, seniors, ainsi que les personnes
                en situation de handicap.
            </p>
            <p className="flex self-center xl:w-1/2 text-xs sm:text-sm lg:text-lg xl:text-xl">
                J&apos;ai suivi un cursus de 5 ans en ostéopathie à l&apos;Institut d&apos;Ostéopathie de Rennes-Bretagne (IORB),
                établissement agréé par le ministère de la Santé. Cette formation de plus de 4 800 heures associe
                sciences biomédicales, techniques ostéopathiques et pratique clinique encadrée auprès de nombreux
                patients avec des créneaux réservés à la prise en charge périnatales.
            </p>

            <div className="flex flex-col items-center gap-2">
                <h2 className='font-bold lg:text-xl xl:text-2xl'>Mes formations</h2>

                <Card>
                    <div className="flex flex-col gap-2">
                        <div className="flex flex-col gap-2">
                            <h3 className="font-bold">Diplômes nationaux et universitaires</h3>
                            <div className="flex flex-row gap-2">
                                <span className="font-bold">2025</span>
                                <span>Diplôme d&apos;Ostéopathe (D.O.) - Institut d&apos;Ostéopathie de Rennes-Bretagne (IORB)</span>
                            </div>
                        </div>

                        <div className="flex flex-col gap-2">
                            <h3 className="font-bold">Travaux</h3>
                            <div className="flex flex-row gap-2">
                                <span className="font-bold">Mémoire de fin d&apos;études</span>
                                <span>« Approche pluridisciplinaire dans la prise en charge des plagiocéphalies positionnelles », revue de littérature.</span>
                            </div>
                        </div>

                        <div className="flex flex-col gap-2">
                            <h3 className="font-bold">Autres formations</h3>
                            <div className="flex flex-row gap-2">
                                <span className="font-bold">2025</span>
                                <span>Symposium Troubles neuro-développementaux chez les enfants - SEROPP</span>
                            </div>

                            <div className="flex flex-row gap-2">
                                <span className="font-bold">2025</span>
                                <span>Sensibilisation aux psychotraumatismes - Centre Hospitalier Guillaume Regnier</span>
                            </div>

                            <div className="flex flex-row gap-2">
                                <span className="font-bold">2024</span>
                                <span>Santé mentale en périnatalité - MOOC - Pédagogie Numérique en Santé</span>
                            </div>

                            <div className="flex flex-row gap-2">
                                <span className="font-bold">2024</span>
                                <span>Santé de la femme (allaitement, post-partum, cancer du sein, violences, endométriose et dyspareunies) - Kookie learning</span>
                            </div>

                            <div className="flex flex-row gap-2">
                                <span className="font-bold">2024</span>
                                <span>Prise en charge de la douleur chez le sportif - Know Pain, Know Gain - Kookie learning</span>
                            </div>

                            <div className="flex flex-row gap-2">
                                <span className="font-bold">2023</span>
                                <span>Déformations crâniennes positionnelles chez les nourrissons - Kookie learning</span>
                            </div>
                        </div>
                    </div>
                </Card>

                <p className="flex self-center xl:w-1/2 text-xs sm:text-sm lg:text-lg xl:text-xl">Je continue à me former régulièrement pour faire évoluer ma pratique.</p>
            </div>

            <div className="flex flex-col items-center gap-2 mt-2.5">
                <h2 className='font-bold  lg:text-xl xl:text-2xl'>Ma vision du soin</h2>

                <p className="flex self-center xl:w-1/2 text-justify text-xs sm:text-sm lg:text-lg xl:text-xl">
                    Pour moi, l&apos;ostéopathie est une approche thérapeutique manuelle et douce, fondée sur une vision
                    globale du corps. Elle s&apos;adapte à chaque personne et prend en compte son contexte de vie dans son
                    ensemble. Elle a une visée à la fois préventive et curative. Une douleur au dos, une tension dans la
                    nuque ou une gêne digestive ne s&apos;expliquent pas toujours au seul endroit où elles se manifestent. Mon
                    rôle est de comprendre d&apos;où vient votre douleur, en tenant compte des liens contextuels, anatomiques,
                    physiologiques, posturaux, etc, entre les différentes parties du corps, puis d&apos;aider votre corps à
                    retrouver mobilité et équilibre.
                </p>
                <p className="flex self-center xl:w-1/2 text-justify text-xs sm:text-sm lg:text-lg xl:text-xl">
                    L&apos;ostéopathe n&apos;est pas le seul professionnel à pouvoir vous aider : je m&apos;inscris dans votre parcours de
                    soin, aux côtés de votre médecin, de votre kinésithérapeute ou de votre sage-femme entre autres. Si
                    votre douleur ne relève pas de l&apos;ostéopathie, je vous oriente vers le bon interlocuteur.
                </p>
                <p className="flex self-center xl:w-1/2 text-justify text-xs sm:text-sm lg:text-lg xl:text-xl">
                    L&apos;ostéopathie ne repose pas sur une technique unique, mais sur un ensemble d&apos;outils. Mon objectif n&apos;est
                    pas d&apos;appliquer une technique en particulier : c&apos;est de choisir, à chaque séance, les outils les plus
                    adaptés à votre situation.
                </p>
                <p className="flex self-center xl:w-1/2 text-justify text-xs sm:text-sm lg:text-lg xl:text-xl">
                    J&apos;attache aussi beaucoup d&apos;importance aux mots et aux explications que je vous donne en consultation.
                    Comprendre sa douleur, c&apos;est déjà trouver des clés pour mieux la gérer au quotidien et limiter les
                    récidives. Les mots comptent aussi : ceux qu&apos;on utilise pour parler de son corps influencent la façon dont
                    le cerveau perçoit la douleur. Je veille donc à vous donner des explications justes, qui rassurent plutôt
                    qu&apos;elles n&apos;inquiètent.
                </p>
            </div>

            <div className="flex flex-col items-center gap-2 mt-2.5 xl:w-1/2 xl:self-center">
                <h2 className='font-bold lg:text-xl xl:text-2xl'>Ma manière d&apos;accompagner</h2>

                <Card>
                    <div className="flex flex-col gap-2">
                        <div className="flex flex-col gap-2">
                            <div className="flex flex-row gap-2">
                                <span className="font-bold">À l&apos;écoute</span>
                                <span>Je prends le temps de comprendre votre histoire, votre quotidien et vos attentes.</span>
                            </div>

                            <div className="flex flex-row gap-2">
                                <span className="font-bold">Douce et adaptée</span>
                                <span>
                                    Ma prise en charge est entièrement personnalisée et se fait toujours dans le
                                    respect de la douleur. J&apos;adapte mes techniques à votre âge, à votre morphologie et à votre
                                    ressenti. Rien n&apos;est fait sans votre accord.
                                </span>
                            </div>

                            <div className="flex flex-row gap-2">
                                <span className="font-bold">Pédagogue</span>
                                <span>
                                    Je vous explique ce que je constate et ce que je fais, pour que vous compreniez
                                    clairement l&apos;origine de votre motif de consultation, et je vous donne des conseils simples à
                                    appliquer chez vous.
                                </span>
                            </div>

                            <div className="flex flex-row gap-2">
                                <span className="font-bold">Dans la durée</span>
                                <span>
                                    Je vous propose un suivi adapté et, si besoin, une orientation vers une prise en
                                    charge pluridisciplinaire. L&apos;objectif est de vous rendre autonome, pas de multiplier 
                                    les séances.
                                </span>
                            </div>
                        </div>
                    </div>
                </Card>
            </div>
        </div>
    );
}