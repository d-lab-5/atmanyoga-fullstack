/**
 * All editable site content lives here, extracted from the design prototype's
 * component state. Keeping it out of the page components means Caroline can
 * update schedules and prices without touching JSX.
 *
 * Blog posts are the exception — they live as MDX files in src/content/blog.
 */

export const contact = {
  phone: '0471 17 74 36',
  phoneHref: 'tel:+32471177436',
  email: 'caroline.fremont76@gmail.com',
  coursAddress: 'Boulevard du Souverain 49, 1160 Auderghem',
  massageAddress: 'Rue des Paons 2, 1160 Auderghem',
  footerAddress:
    'Cours — Boulevard du Souverain 49 · Massages — rue des Paons 2, 1160 Auderghem',
  abepy:
    'Atmanyoga est membre de l’ABEPY — Association Belge des Enseignants et Pratiquants de Yoga',
}

export const nav = [
  { path: '/', label: 'Accueil' },
  { path: '/cours/', label: 'Cours et ateliers' },
  { path: '/massage/', label: 'Massage en conscience' },
  { path: '/stages/', label: 'Stages' },
  { path: '/blog/', label: 'Blog' },
  { path: '/qui-suis-je/', label: 'Qui suis-je?' },
  { path: '/espace-membre/', label: 'Se connecter' },
]

export const footerLinks = [
  { label: 'Cours et ateliers', path: '/cours/' },
  { label: 'Massage en conscience', path: '/massage/' },
  { label: 'Stages', path: '/stages/' },
  { label: 'Blog', path: '/blog/' },
]

/* ---- Home ------------------------------------------------------------- */

export const pillars = [
  {
    kicker: 'Cours hebdomadaires',
    title: 'Hatha yoga en groupe',
    desc: 'Postures, souffle et relaxation, du yoga doux au plus soutenu, dans une salle entièrement équipée pour la pratique.',
    cta: 'Horaires et tarifs',
    path: '/cours/',
  },
  {
    kicker: 'Massages',
    title: 'Massage en conscience',
    desc: 'Un massage d’éveil psychocorporel qui libère les blocages musculaires et la respiration, séance après séance.',
    cta: 'Découvrir la séance',
    path: '/massage/',
  },
  {
    kicker: 'Stages',
    title: 'Retraites et ateliers',
    desc: 'Des temps longs, en Belgique et dans l’Aveyron, pour approfondir la pratique et le silence.',
    cta: 'Voir les dates',
    path: '/stages/',
  },
]

export const stagesShort = [
  {
    day: '15',
    month: 'Juin 2026',
    title: 'Retraite de yoga dans l’Aveyron',
    place: 'Saint-Victor-et-Melvieu, France',
    meta: '6 jours · 4 places restantes',
  },
  {
    day: '12',
    month: 'Sept 2026',
    title: 'Stage de base — massage en conscience',
    place: 'Saint-Victor-et-Melvieu, France',
    meta: 'Résidentiel · inscriptions ouvertes',
  },
]

/* ---- Cours ------------------------------------------------------------ */

export const weekly = [
  {
    day: 'Lundis',
    name: 'Hatha yoga',
    note: 'Tous niveaux',
    time: '18h00 – 19h30',
    price: '9 séances · 126 €',
    seats: 2,
  },
  {
    day: 'Lundis',
    name: 'Hatha yoga',
    note: 'Pratique soutenue',
    time: '19h45 – 21h15',
    price: '9 séances · 126 €',
    seats: 4,
  },
  {
    day: 'Mercredis',
    name: 'Yoga doux',
    note: 'Rythme lent, chaise possible',
    time: '16h30 – 17h45',
    price: '10 séances · 140 €',
    seats: 5,
  },
  {
    day: 'Mercredis',
    name: 'Hatha yoga',
    note: 'Tous niveaux',
    time: '18h00 – 19h30',
    price: '10 séances · 140 €',
    seats: 0,
  },
  {
    day: 'Jeudis',
    name: 'Hatha yoga',
    note: 'Matin',
    time: '8h45 – 10h15',
    price: '9 séances · 126 €',
    seats: 3,
  },
  {
    day: 'Vendredis',
    name: 'Yoga Nidra et postures',
    note: 'Relaxation profonde',
    time: '8h30 – 10h00',
    price: '9 séances · 126 €',
    seats: 6,
  },
]

/* ---- Massage ---------------------------------------------------------- */

export const massageSteps = [
  {
    n: '1',
    title: 'Le temps d’échange',
    desc: 'Nous commençons par un moment de dialogue pour faire le point sur votre état du jour : tensions, fatigue, besoins, émotions, attentes.',
  },
  {
    n: '2',
    title: 'Le recentrage en douceur',
    desc: 'Avant d’aller sur la table, un temps de recentrage sur la chaise vous est proposé : respiration, conscience corporelle, retour à soi.',
  },
  {
    n: '3',
    title: 'L’installation sur la table',
    desc: 'Vous êtes ensuite invité·e à vous installer confortablement sur la table de massage, dans un espace chaleureux, calme et respectueux.',
  },
  {
    n: '4',
    title: 'Le massage',
    desc: 'Il commence par l’application de l’huile, puis continue à travers un massage adapté à vos besoins : détente musculaire, respiration, relâchement profond, circulation énergétique.',
  },
  {
    n: '5',
    title: 'Le rituel de fin',
    desc: 'La séance se termine par un temps de retour à soi, qui permet d’intégrer ce qui a été vécu.',
  },
]

export const massagePrices = [
  {
    name: 'La séance de massage',
    note: '90 minutes sur place, 60 minutes de massage',
    price: '70 €',
  },
  { name: 'Abonnement 3 massages', note: 'Valable 6 mois après achat', price: '200 €' },
  { name: 'Abonnement 5 massages', note: 'Valable 8 mois après achat', price: '320 €' },
]

/* ---- Stages ----------------------------------------------------------- */

export const stages = [
  {
    id: 'ay-stage-1',
    kicker: 'Retraite',
    title: 'Retraite de yoga dans l’Aveyron',
    image: 'stage-aveyron.jpg',
    desc: 'Six jours de pratique matin et soir, dans une ferme au bord du Tarn : postures, pranayama, Yoga Nidra et de longs temps de silence. Cuisine végétarienne, chambres partagées ou individuelles.',
    dates: '15 – 20/06 2026',
    place: '737 Rte de Bosc, Saint-Victor-et-Melvieu',
    price: 'à partir de 690 euros',
  },
  {
    id: 'ay-stage-2',
    kicker: 'Formation',
    title: 'Stage de base — massage en conscience',
    image: 'volcan.jpg',
    desc: 'Le premier module résidentiel de la formation au massage en conscience : toucher, écoute, présence. Ouvert à toute personne curieuse, sans prérequis.',
    dates: '12 – 17/09 2026',
    place: 'Saint-Victor-et-Melvieu, France',
    price: 'sur demande',
  },
]

/* ---- Réservation ------------------------------------------------------ */

export const services = [
  {
    id: 'essai',
    kicker: 'Yoga',
    name: 'Cours d’essai',
    desc: 'Une séance découverte avant de rejoindre un abonnement.',
    duration: '1 h 30',
    price: '16 €',
  },
  {
    id: 'hebdo',
    kicker: 'Yoga',
    name: 'Cours hebdomadaire',
    desc: 'Rejoindre un groupe existant, au prorata des semaines restantes.',
    duration: '1 h 30',
    price: '14 € / séance',
  },
  {
    id: 'massage',
    kicker: 'Massage',
    name: 'Massage en conscience',
    desc: 'Échange, recentrage, massage à l’huile et rituel de fin.',
    duration: '1 h 30',
    price: '70 €',
  },
  {
    id: 'prive',
    kicker: 'Yoga',
    name: 'Cours à la demande',
    desc: 'Seul·e ou avec vos ami·e·s, sur un besoin précis.',
    duration: '1 h',
    price: '60 €',
  },
]

export const slots = {
  essai: [
    ['Lun 13/04', '18h00', true],
    ['Mer 15/04', '16h30', true],
    ['Mer 15/04', '18h00', false],
    ['Jeu 16/04', '8h45', true],
    ['Ven 17/04', '8h30', true],
    ['Lun 20/04', '19h45', true],
  ],
  hebdo: [
    ['Lundis', '18h00', true],
    ['Lundis', '19h45', true],
    ['Mercredis', '16h30', true],
    ['Mercredis', '18h00', false],
    ['Jeudis', '8h45', true],
    ['Vendredis', '8h30', true],
  ],
  massage: [
    ['Mar 14/04', '10h00', true],
    ['Mar 14/04', '14h00', true],
    ['Mer 15/04', '9h30', false],
    ['Jeu 16/04', '13h00', true],
    ['Ven 17/04', '11h00', true],
    ['Sam 18/04', '10h00', true],
  ],
  prive: [
    ['Mar 14/04', '17h00', true],
    ['Jeu 16/04', '11h00', true],
    ['Sam 18/04', '14h00', true],
    ['Sam 18/04', '16h00', true],
  ],
}

/* ---- Qui suis-je ------------------------------------------------------ */

export const bio = [
  {
    title: 'Un chemin de pratique depuis 1995',
    text: 'Ma première rencontre avec le yoga remonte à 1995, à Magdeburg, en Allemagne. Depuis ce jour, la pratique m’accompagne comme un fil discret mais essentiel de ma vie. J’ai cheminé à travers de nombreux cours et stages, guidée par des enseignants passionnés, engagés dans une transmission vivante et authentique.',
  },
  {
    title: 'Une formation qui ouvre un espace intérieur',
    text: 'En 2016, j’ai entrepris la formation de professeure de yoga au sein de l’école Dhyana Formation, à Bruxelles. Cette formation, qui se déroule en quatre ans, est un chemin profond, à la fois exigeant et transformateur, que j’ai aujourd’hui à cœur de partager. Depuis, je continue à nourrir ma pratique auprès de divers enseignants, notamment en Yoga Nidra et en Yoga Intégral.',
  },
  {
    title: 'Le massage en conscience : approfondir la présence',
    text: 'Ma pratique est également imprégnée de ma formation en massage en conscience, une approche corporelle subtile qui invite à une qualité de présence et d’écoute fine, envers soi-même et envers l’autre. Cette sensibilité développée dans le toucher traverse aujourd’hui ma manière d’enseigner.',
  },
  {
    title: 'Un yoga accessible et vivant',
    text: 'Un yoga postural pratiqué en salle, en groupe ou lors d’ateliers ; un yoga doux et un yoga sur chaise, notamment auprès de personnes âgées ou à mobilité réduite ; le yoga en entreprise, pour relier détente, ancrage et recentrage ; et le Yoga Nidra, pour accompagner vers une relaxation profonde et un état de conscience élargi.',
  },
]

export const bioTags = [
  'École Dhyana Formation',
  'Yoga Nidra',
  'Yoga Intégral',
  'Massage en conscience',
  'Membre ABEPY',
]

/* ---- Espace membre ---------------------------------------------------- */

export const memberPerks = [
  'Suivre votre abonnement et les séances restantes',
  'Signaler une absence et poser un rattrapage',
  'Écouter les Yoga Nidra enregistrés',
  'Gérer vos inscriptions aux stages',
]

export const memberSessions = [
  'Mer 13/05 · 18h00',
  'Mer 20/05 · 18h00',
  'Mer 27/05 · 18h00',
  'Mer 10/06 · 18h00',
]

export const plans = [
  { id: '9', name: '9 séances', price: '126 €', note: 'Trimestre court · 14 € la séance' },
  { id: '10', name: '10 séances', price: '140 €', note: 'Formule actuelle · 14 € la séance' },
  { id: 'duo', name: 'Deux cours par semaine', price: '252 €', note: 'Lundis et mercredis' },
]

export const videos = [
  {
    kind: 'Yoga Nidra',
    title: 'Rotation de conscience',
    meta: '25 min · allongé',
    image: 'coquelicots.jpg',
  },
  {
    kind: 'Séance courte',
    title: 'Réveil du dos, debout',
    meta: '15 min · sans matériel',
    image: 'yoga-mat.jpg',
  },
  {
    kind: 'Pranayama',
    title: 'Respiration alternée guidée',
    meta: '12 min · assis',
    image: 'volcan.jpg',
  },
  {
    kind: 'Yoga sur chaise',
    title: 'Séance complète assise',
    meta: '30 min · mobilité réduite',
    image: 'massage-room.jpg',
  },
]
