import type { Locale } from './content';

export const agencyContacts = {
  phone:'+257 66 93 08 08',
  alternate_phone:'+257 62 44 96 93',
  email:'edenglobaltravels@gmail.com',
  business:'Rohero I, Avenue du 18 Septembre – Bujumbura'
};

export const agencyCopy = {
  fr:{
    motto:'Vivez le paradis sur Terre',
    gateway:'Votre passerelle entre le Burundi et le monde',
    about:'Eden Global Travels est une agence de voyage à portée internationale, basée à Bujumbura. Nous planifions et gérons chaque étape de votre déplacement, que vous voyagiez dans la région, vers un autre continent ou que vous veniez découvrir le Burundi, avec la sécurité, le confort et l’efficacité au cœur de notre service.',
    vision:'Être le partenaire de confiance qui relie le Burundi au monde : accompagner nos clients dans leurs voyages internationaux en toute sérénité, et accueillir les visiteurs du monde entier pour faire du Burundi une destination incontournable en Afrique.',
    signature:'Votre voyage, votre découverte, notre expertise.'
  },
  en:{
    motto:'Discover Paradise on Earth',
    gateway:'Your gateway between Burundi and the world',
    about:'Eden Global Travels is an international-minded travel agency based in Bujumbura. We plan and manage every stage of your journey, whether you are flying across the region, travelling to another continent or coming to discover Burundi, with safety, comfort and efficiency at the heart of our service.',
    vision:'To be a trusted travel partner connecting Burundi to the world: helping our clients travel internationally with confidence, and welcoming international visitors to discover Burundi as a must-visit destination in Africa.',
    signature:'Your Journey, Your Exploration, Our Expertise.'
  }
} satisfies Record<Locale, Record<string,string>>;

export const travelBenefits = [
  {fr:['Organisation de bout en bout','Du départ au retour, une seule équipe gère l’ensemble de votre voyage.'],en:['Door-to-door organization','From departure to return, one team handles your entire trip.']},
  {fr:['Portée régionale et internationale','Billets, hôtels, visas et circuits vers l’Afrique et le reste du monde.'],en:['Regional and international reach','Flights, hotels, visas and tours for destinations in Africa and beyond.']},
  {fr:['Voyages sur mesure','Déplacements professionnels, voyages en famille, circuits de groupe et safaris adaptés à vos besoins.'],en:['Tailor-made journeys','Business trips, family travel, group tours and safaris designed around your needs.']},
  {fr:['Assistance fiable à chaque étape','Avant, pendant et après votre voyage, pour un déplacement sans stress.'],en:['Reliable support at every step','Before, during and after your trip, for a stress-free journey.']}
];

export const services = [
  {id:'air-ticketing',fr:['Billetterie aérienne','Billets régionaux et internationaux à des tarifs avantageux, vers l’Afrique et le reste du monde.'],en:['Air Ticketing','Regional and international tickets at competitive rates, to destinations across Africa and beyond.']},
  {id:'tours',fr:['Circuits & forfaits','Circuits sur mesure et safaris au Burundi et à l’étranger, pour particuliers, familles et groupes.'],en:['Tours & Packages','Tailor-made tours and safaris in Burundi and abroad, for individuals, families and groups.']},
  {id:'visa-assistance',fr:['Assistance visa','Accompagnement professionnel pour vos demandes de visa et formalités de voyage selon votre destination.'],en:['Visa Assistance','Professional guidance through visa applications and travel formalities for your destination.']},
  {id:'hotels',fr:['Réservation d’hôtels','Réservations au Burundi et à l’étranger, dans un large choix d’hébergements adaptés à vos besoins.'],en:['Hotel Reservation','Bookings in Burundi and abroad, across a wide range of accommodations to suit your needs.']},
  {id:'travel-assistance',fr:['Assistance voyage','Suivi personnalisé avant, pendant et après votre voyage, où que vous alliez.'],en:['Travel Assistance','Personalized support before, during and after your trip, wherever you travel.']}
];

export const socialPlatforms = {
  facebook:'Facebook',
  instagram:'Instagram',
  linkedin:'LinkedIn',
  x:'X',
  tiktok:'TikTok',
  whatsapp:'WhatsApp'
} as const;
