// Données de démonstration & avatars SVG légers pour Baraka Jam (V0)

window.BARAKA_AVATARS = [
  {
    id: 'vinyl',
    label: 'Vinyle',
    bg: '#A238FF',
    svg: `<svg viewBox="0 0 64 64" fill="none" aria-hidden="true">
      <circle cx="32" cy="32" r="24" fill="#1E1E1E"/>
      <circle cx="32" cy="32" r="19" stroke="#3A3633" stroke-width="1.2"/>
      <circle cx="32" cy="32" r="14" stroke="#3A3633" stroke-width="1.2"/>
      <circle cx="32" cy="32" r="9" fill="#D95D39"/>
      <circle cx="32" cy="32" r="3" fill="#FAF8F5"/>
    </svg>`
  },
  {
    id: 'guitar',
    label: 'Guitare folk',
    bg: '#F5E653',
    svg: `<svg viewBox="0 0 64 64" fill="none" aria-hidden="true">
      <path d="M46 12L52 18L47 23L41 17L46 12Z" fill="#D95D39"/>
      <path d="M43 20L29 34" stroke="#1E1E1E" stroke-width="3.5" stroke-linecap="round"/>
      <path d="M34 33C38 37 37 44 31 48C25 52 17 51 14 45C11 39 14 32 19 29C22 27 25 27 28 28C30 29 32 31 34 33Z" fill="#3D7A68"/>
      <circle cx="24" cy="40" r="4.5" fill="#FAF8F5"/>
      <path d="M21 43L27 37" stroke="#1E1E1E" stroke-width="1.8" stroke-linecap="round"/>
    </svg>`
  },
  {
    id: 'bass',
    label: 'Basse groove',
    bg: '#8EEAF7',
    svg: `<svg viewBox="0 0 64 64" fill="none" aria-hidden="true">
      <rect x="29" y="10" width="6" height="24" rx="2" fill="#1E1E1E"/>
      <circle cx="28" cy="14" r="2" fill="#D95D39"/>
      <circle cx="28" cy="20" r="2" fill="#D95D39"/>
      <circle cx="36" cy="17" r="2" fill="#D95D39"/>
      <path d="M22 32C18 35 17 44 21 49C25 54 39 54 43 49C47 44 45 35 40 32C36 30 26 30 22 32Z" fill="#5B4B8A"/>
      <rect x="26" y="38" width="12" height="4" rx="1.5" fill="#FAF8F5"/>
      <rect x="26" y="45" width="12" height="3" rx="1" fill="#1E1E1E"/>
    </svg>`
  },
  {
    id: 'drums',
    label: 'Batterie / MPC',
    bg: '#FF6B3D',
    svg: `<svg viewBox="0 0 64 64" fill="none" aria-hidden="true">
      <rect x="14" y="24" width="36" height="22" rx="4" fill="#D95D39"/>
      <ellipse cx="32" cy="24" rx="18" ry="5" fill="#FAF8F5" stroke="#1E1E1E" stroke-width="2"/>
      <path d="M18 13L30 23M46 13L34 23" stroke="#1E1E1E" stroke-width="2.5" stroke-linecap="round"/>
      <circle cx="18" cy="13" r="2.5" fill="#1E1E1E"/>
      <circle cx="46" cy="13" r="2.5" fill="#1E1E1E"/>
    </svg>`
  },
  {
    id: 'keys',
    label: 'Clavier / Synthé',
    bg: '#F4A2B8',
    svg: `<svg viewBox="0 0 64 64" fill="none" aria-hidden="true">
      <rect x="11" y="20" width="42" height="24" rx="4" fill="#1E1E1E"/>
      <rect x="14" y="23" width="36" height="18" rx="2" fill="#FAF8F5"/>
      <line x1="23" y1="23" x2="23" y2="41" stroke="#D8D2C8" stroke-width="1.5"/>
      <line x1="32" y1="23" x2="32" y2="41" stroke="#D8D2C8" stroke-width="1.5"/>
      <line x1="41" y1="23" x2="41" y2="41" stroke="#D8D2C8" stroke-width="1.5"/>
      <rect x="20" y="23" width="5" height="11" rx="1" fill="#1E1E1E"/>
      <rect x="29.5" y="23" width="5" height="11" rx="1" fill="#1E1E1E"/>
      <rect x="39" y="23" width="5" height="11" rx="1" fill="#1E1E1E"/>
      <circle cx="18" cy="16" r="2.5" fill="#3D7A68"/>
      <circle cx="26" cy="16" r="2.5" fill="#D95D39"/>
    </svg>`
  },
  {
    id: 'sax',
    label: 'Cuivres / Sax',
    bg: '#F5E653',
    svg: `<svg viewBox="0 0 64 64" fill="none" aria-hidden="true">
      <path d="M22 14H28L32 42C32 46 36 48 40 46C43 44 44 39 42 35L47 33C51 40 48 49 41 52C33 55 25 50 25 41L23 19H18V14H22Z" fill="#D49A35"/>
      <ellipse cx="45" cy="34" rx="5" ry="2.5" transform="rotate(-22 45 34)" fill="#1E1E1E"/>
      <circle cx="28" cy="25" r="2" fill="#FAF8F5"/>
      <circle cx="29" cy="31" r="2" fill="#FAF8F5"/>
      <circle cx="30" cy="37" r="2" fill="#FAF8F5"/>
    </svg>`
  },
  {
    id: 'mic',
    label: 'Chant / Micro',
    bg: '#8EEAF7',
    svg: `<svg viewBox="0 0 64 64" fill="none" aria-hidden="true">
      <rect x="24" y="12" width="16" height="24" rx="8" fill="#3D7A68"/>
      <line x1="25" y1="20" x2="39" y2="20" stroke="#FAF8F5" stroke-width="1.8"/>
      <line x1="25" y1="26" x2="39" y2="26" stroke="#FAF8F5" stroke-width="1.8"/>
      <path d="M19 28C19 35.18 24.82 41 32 41C39.18 41 45 35.18 45 28" stroke="#1E1E1E" stroke-width="2.5" stroke-linecap="round"/>
      <line x1="32" y1="41" x2="32" y2="51" stroke="#1E1E1E" stroke-width="2.5" stroke-linecap="round"/>
      <line x1="24" y1="51" x2="40" y2="51" stroke="#1E1E1E" stroke-width="2.5" stroke-linecap="round"/>
    </svg>`
  },
  {
    id: 'amp',
    label: 'Ampli cozy',
    bg: '#A238FF',
    svg: `<svg viewBox="0 0 64 64" fill="none" aria-hidden="true">
      <rect x="13" y="16" width="38" height="32" rx="4" fill="#1E1E1E"/>
      <rect x="17" y="25" width="30" height="19" rx="2" fill="#E5E0D8"/>
      <circle cx="24" cy="34.5" r="5.5" fill="#3A3633"/>
      <circle cx="40" cy="34.5" r="5.5" fill="#3A3633"/>
      <circle cx="20" cy="20.5" r="1.8" fill="#D95D39"/>
      <circle cx="26" cy="20.5" r="1.8" fill="#FAF8F5"/>
      <circle cx="32" cy="20.5" r="1.8" fill="#FAF8F5"/>
      <circle cx="44" cy="20.5" r="1.8" fill="#3D7A68"/>
    </svg>`
  }
];

window.BARAKA_PROFILES = [
  {
    id: 'theo',
    name: 'Théo',
    age: 34,
    cityBucket: 'Autres',
    location: 'Faches-Thumesnil',
    instrument: 'Saxophone alto',
    instrumentCategories: ['Autres'],
    levelCategory: 'Débutant',
    levelLabel: 'Débutant décomplexé (3 ans)',
    styles: ['Jazz', 'Bossa Nova', 'Blues'],
    influences: 'Blue Bossa, Les Yeux noirs, Minor Swing',
    bio: 'Je joue dans mon salon depuis trois ans. Je maîtrise les accords de base et quelques riffs, je cherche un(e) batteur(se) ou un(e) chanteur(se) cool pour progresser sans pression.',
    availability: 'Soirs en semaine & dimanche après-midi',
    contact: '@theo.sax (FB)',
    contactType: 'Facebook',
    avatarId: 'sax'
  },
  {
    id: 'chloe',
    name: 'Chloé',
    age: 34,
    cityBucket: 'Lille',
    location: 'Lille (Vieux-Lille)',
    instrument: 'Basse électrique',
    instrumentCategories: ['Basse'],
    levelCategory: 'Intermédiaire',
    levelLabel: 'Intermédiaire',
    styles: ['Funk', 'Soul', 'Groove', 'Neo-Soul'],
    influences: 'Vulfpeck, Anderson .Paak, Chic',
    bio: "Bassiste orientée groove. J'adore caler une ligne de basse qui tourne pendant 20 minutes avec un clavier et une batterie. J'ai un petit ampli transportable.",
    availability: 'Week-end',
    contact: 'chloe.bass@exemple.fr',
    contactType: 'Email',
    avatarId: 'bass'
  },
  {
    id: 'lucas',
    name: 'Lucas',
    age: 24,
    cityBucket: "Villeneuve-d'Ascq",
    location: "Villeneuve-d'Ascq",
    instrument: 'Batterie / Cajón',
    instrumentCategories: ['Batterie/Percu'],
    levelCategory: 'Débutant',
    levelLabel: 'Débutant + (2 ans)',
    styles: ['Rock alternatif', 'Punk-Rock', 'Reggae'],
    influences: 'Foo Fighters, Bob Marley, Green Day',
    bio: "Pas de batterie acoustique en appart, mais j'ai un cajón et une batterie électronique transportable. Motivateur officiel pour garder le tempo !",
    availability: 'Mercredi soir & samedi',
    contact: '@lucas_beats59 (Insta)',
    contactType: 'Instagram',
    avatarId: 'drums'
  },
  {
    id: 'ines',
    name: 'Inès',
    age: 31,
    cityBucket: 'Roubaix',
    location: 'Roubaix',
    instrument: 'Chant & Clavier / Synthé',
    instrumentCategories: ['Chant/Clavier'],
    levelCategory: 'Intermédiaire',
    levelLabel: 'Intermédiaire',
    styles: ['Pop française', 'Électro-Pop', 'Chanson'],
    influences: 'Clara Luciani, Metronomy, Juliette Armanet',
    bio: 'Je compose des petites boucles au clavier et j’aime poser ma voix dessus. Je cherche un guitariste ou bassiste pour habiller mes morceaux et reprendre des classiques.',
    availability: 'Mardi & jeudi soir',
    contact: 'ines.keys@exemple.fr',
    contactType: 'Email',
    avatarId: 'keys'
  },
  {
    id: 'thomas',
    name: 'Thomas',
    age: 42,
    cityBucket: 'Autres',
    location: 'Marcq-en-Barœul',
    instrument: 'Saxophone ténor',
    instrumentCategories: ['Autres'],
    levelCategory: 'Confirmé',
    levelLabel: 'Confirmé (reprise après pause)',
    styles: ['Jazz', 'Blues', 'Lo-Fi'],
    influences: 'Miles Davis (standards simples), Bill Withers, Kamasi Washington',
    bio: "J'ai repris le sax après 10 ans d'arrêt. Je cherche des musiciens patients pour improviser sur des grilles blues ou jazz tranquilles autour d'un café.",
    availability: 'Samedi matin & dimanche',
    contact: 'thomas.sax59@exemple.fr',
    contactType: 'Email',
    avatarId: 'vinyl'
  },
  {
    id: 'maya',
    name: 'Maya',
    age: 27,
    cityBucket: 'Lille',
    location: 'Lille (Moulins)',
    instrument: 'Guitare folk & Ukulélé',
    instrumentCategories: ['Guitare'],
    levelCategory: 'Grand débutant',
    levelLabel: 'Grand débutant (6 mois)',
    styles: ['Folk', 'Acoustique', 'Variété internationale'],
    influences: 'Vance Joy, Ben Harper, Tracy Chapman',
    bio: "Je connais 6 accords et je chante faux quand je me concentre, mais j'ai un grand salon et plein de bonne humeur. Idéal pour un autre grand débutant !",
    availability: 'Week-end',
    contact: '@maya_ukulele (Insta)',
    contactType: 'Instagram',
    avatarId: 'guitar'
  },
  {
    id: 'mehdi',
    name: 'Mehdi',
    age: 36,
    cityBucket: 'Autres',
    location: 'Lambersart',
    instrument: 'Percussions / Beatmaker (MPC)',
    instrumentCategories: ['Batterie/Percu'],
    levelCategory: 'Intermédiaire',
    levelLabel: 'Intermédiaire',
    styles: ['Hip-Hop', 'Lo-Fi', 'Jazz-Rap'],
    influences: 'J Dilla, Nujabes, De La Soul',
    bio: 'Je lance des beats Hip-Hop / Lo-Fi sur ma MPC et je cherche un guitariste, un bassiste ou un cuivriste pour improviser en live par-dessus.',
    availability: 'Vendredi soir & week-end',
    contact: '@mehdi.mpc (Insta)',
    contactType: 'Instagram',
    avatarId: 'amp'
  },
  {
    id: 'claire',
    name: 'Claire',
    age: 29,
    cityBucket: 'Lille',
    location: 'Lille (Fives)',
    instrument: 'Violon & Chant',
    instrumentCategories: ['Autres', 'Chant/Clavier'],
    levelCategory: 'Confirmé',
    levelLabel: 'Confirmée (classique) / Débutante en impro',
    styles: ['Folk', 'Rock celtique', 'Pop indé'],
    influences: 'Arcade Fire, The Lumineers, Andrew Bird',
    bio: "12 ans de conservatoire mais zéro expérience en improvisation ! Je veux sortir des partitions et apprendre à jouer à l'oreille avec d'autres musiciens.",
    availability: 'Lundi & mercredi soir',
    contact: 'claire.violon@exemple.fr',
    contactType: 'Email',
    avatarId: 'mic'
  }
];
