import {
  Building2,
  FileCheck2,
  MonitorSmartphone,
} from 'lucide-react'

export const services = [
  {
    id: 'creation',
    icon: Building2,
    title: 'Création d’entreprise',
    short:
      'Nous prenons en charge toutes les formalités pour la constitution légale de votre société.',
    intro:
      'Nous accompagnons les entrepreneurs et sociétés dans toutes les étapes de création de leur entreprise en RDC : choix de la forme juridique, constitution du dossier, dépôt auprès des administrations compétentes et suivi jusqu’à l’obtention des documents officiels.',
    points: [
      'Conseil sur la forme juridique adaptée à votre projet',
      'Constitution et dépôt du dossier de création',
      'Suivi administratif jusqu’à l’obtention des documents définitifs',
      'Accompagnement post-création (formalités complémentaires)',
    ],
    cta: 'Démarrer la création de mon entreprise',
    image: '/accompagnement.jpg',
  },
  {
    id: 'agrements',
    icon: FileCheck2,
    title: 'Agréments et autorisations',
    short:
      'Obtenez les agréments et autorisations nécessaires à l’exercice de votre activité en RDC.',
    intro:
      'Certaines activités nécessitent des agréments ou autorisations spécifiques avant de pouvoir être exercées légalement en RDC. Hope Services vous aide à identifier les autorisations requises pour votre secteur et prend en charge les démarches auprès des administrations concernées.',
    points: [
      'Identification des agréments/autorisations nécessaires à votre activité',
      'Constitution du dossier réglementaire',
      'Suivi de la demande auprès des administrations compétentes',
      'Renouvellement et mise à jour des agréments existants',
    ],
    cta: 'Vérifier les agréments dont j’ai besoin',
    image: '/certificat-agrement.jpeg',
  },
  {
    id: 'digital',
    icon: MonitorSmartphone,
    title: 'Sites internet & applications de gestion',
    short:
      'Développement de sites internet professionnels et d’applications de gestion adaptés à votre activité.',
    intro:
      'Nous concevons des sites internet professionnels et des applications de gestion adaptés aux besoins réels de votre entreprise, pour renforcer votre présence en ligne et simplifier votre gestion quotidienne.',
    points: [
      'Sites vitrines professionnels pensés pour convertir vos visiteurs en clients',
      'Applications de gestion sur mesure (stock, clients, facturation, etc.)',
      'Maintenance et évolution de vos outils digitaux',
      'Accompagnement et formation à l’utilisation des outils livrés',
    ],
    cta: 'Discuter de mon projet digital',
    image: '/solutions-digitales.jpg',
  },
]

export const faqs = [
  {
    q: 'Quels documents dois-je fournir pour créer mon entreprise ?',
    a: 'La liste des documents dépend de la forme juridique choisie ; nous vous transmettons une liste précise dès notre premier échange.',
  },
  {
    q: 'Combien de temps prend la création d’une entreprise en RDC ?',
    a: 'Le délai varie selon les administrations concernées ; nous vous communiquons une estimation réaliste dès l’étude de votre dossier.',
  },
  {
    q: 'Quels types d’agréments pouvez-vous m’aider à obtenir ?',
    a: 'Cela dépend de votre secteur d’activité ; contactez-nous pour identifier précisément les autorisations nécessaires à votre projet.',
  },
  {
    q: 'Proposez-vous un accompagnement en dehors de Kinshasa ?',
    a: 'Nous accompagnons des clients dans plusieurs villes de la RDC. Contactez-nous pour confirmer la prise en charge de votre dossier selon votre localisation.',
  },
  {
    q: 'Combien coûtent vos prestations ?',
    a: 'Chaque dossier étant différent, nous établissons un devis personnalisé après avoir échangé sur votre besoin.',
  },
  {
    q: 'Puis-je suivre l’avancement de mon dossier ?',
    a: 'Oui, nous assurons un suivi régulier et transparent tout au long de la procédure.',
  },
  {
    q: 'Concevez-vous aussi des applications mobiles, ou uniquement des sites internet ?',
    a: 'Nous réalisons aussi bien des sites internet que des applications de gestion sur mesure. Parlez-nous de votre projet pour évaluer la solution la plus adaptée.',
  },
  {
    q: 'Comment vous contacter rapidement ?',
    a: 'Le plus simple est de nous écrire directement sur WhatsApp au +243 907 261 576, ou par email à contact@hopeservicesdrc.com.',
  },
]

export const testimonials = [
  {
    name: 'Client accompagné',
    company: 'Entreprise de construction — Kinshasa',
    rating: 5,
    text: 'Hope Services a géré tout notre dossier d’agrément du début à la fin. Nous avons obtenu notre certificat sans stress, avec un suivi clair à chaque étape.',
  },
  {
    name: 'Cliente accompagnée',
    company: 'Commerce & distribution',
    rating: 5,
    text: 'Une équipe sérieuse et disponible. La création de ma société a été beaucoup plus simple que je ne l’imaginais.',
  },
  {
    name: 'Client accompagné',
    company: 'Prestataire de services',
    rating: 5,
    text: 'Ils ont réalisé notre site internet et une application de gestion adaptée à notre activité. Professionnalisme et écoute au rendez-vous.',
  },
]
