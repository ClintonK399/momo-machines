// src/mockData.ts

export type MachineCategory = "standard" | "vip";

export interface Machine {
  id: number;
  name: string;
  price: number;
  daily: number;
  image: string;
  imageAlt: string;
  category: MachineCategory;
  badge?: string;
}

export const FALLBACK_MACHINE_IMAGE =
  "data:image/svg+xml;utf8," +
  encodeURIComponent(
    `<svg xmlns="http://www.w3.org/2000/svg" width="800" height="500" viewBox="0 0 800 500">
      <rect width="800" height="500" fill="#1e293b"/>
      <text x="50%" y="50%" dominant-baseline="middle" text-anchor="middle" fill="#94a3b8" font-family="sans-serif" font-size="24">
        Image indisponible
      </text>
    </svg>`
  );

export const MACHINES: Machine[] = [
  // ==========================================
  // --- 15 STANDARD MACHINES (Solar & Agriculture) ---
  // ==========================================
  {
    id: 1,
    name: "Lampe Solaire LED 10W",
    price: 5000,
    daily: 1300,
    category: "standard",
    image:
      "https://encrypted-tbn1.gstatic.com/licensed-image?q=tbn:ANd9GcSauadC1qE9Bq-mrSDj5D2zL_A5eMmnvTbgtDMPtodTv5uftKqX7pEl6XxSALSZGFJDb88cRCerXm3ofXI",
    imageAlt: "Lampe extérieure LED alimentée par panneau solaire sur poteau",
  },
  {
    id: 2,
    name: "Panneau Solaire Portable 20W",
    price: 8000,
    daily: 2080,
    category: "standard",
    image:
      "https://encrypted-tbn0.gstatic.com/licensed-image?q=tbn:ANd9GcQ-tFmdR68pljL-gMCAnYmjjRyv0eO8ZO8TRbmIxt_8FYifkXP26b3d_HK3uORf62tMMlvM46dWTRquSLY",
    imageAlt: "Panneau solaire portable pliable en charge en extérieur",
  },
  {
    id: 3,
    name: "Motoculteur Agricole",
    price: 12000,
    daily: 3120,
    category: "standard",
    image:
      "https://encrypted-tbn0.gstatic.com/licensed-image?q=tbn:ANd9GcSnK2hroi0bZryuxqt8kEvKMF8mVruKOd9YyXC694lF8okBIHGzcs4C2kaM_P1PhGRvxw3HVgnpnkbb_N0",
    imageAlt: "Motoculteur agricole dans un champ cultivé",
  },
  {
    id: 4,
    name: "Kit Solaire d'Éclairage 30W",
    price: 18000,
    daily: 4680,
    category: "standard",
    image:
      "https://encrypted-tbn1.gstatic.com/licensed-image?q=tbn:ANd9GcQey6AM3WNHRb14ZSzQmReUuaDUeTuduPSryyIVdU4i_bmfKlvuFCqlxWV_2AQ3a3mWCxkLHj4cu1BZlH8",
    imageAlt: "Kit solaire domestique d'éclairage et de recharge portable",
  },
  {
    id: 5,
    name: "Pompe à Eau Agricole",
    price: 25000,
    daily: 6500,
    category: "standard",
    image:
      "https://encrypted-tbn2.gstatic.com/licensed-image?q=tbn:ANd9GcRVwFS0g0N2-T9MO1F8o7hfon0YM0u8wG3DdNnzVD0VemkbpM_EITwHG67yEOsDFIP0Ck3WNfipqDo2F1E",
    imageAlt: "Système de pompage d'eau pour l'irrigation agricole",
  },
  {
    id: 6,
    name: "Panneau Solaire 100W",
    price: 30000,
    daily: 7800,
    category: "standard",
    image:
      "https://encrypted-tbn3.gstatic.com/licensed-image?q=tbn:ANd9GcSbULeHWxj-a_42bwtlVc3MlV3GEBareuAoZ5QP2fdfNnQxKv0WeuFEl18uspziekDHy0g05HUpdvidacQ",
    imageAlt: "Module photovoltaïque solaire individuel",
    badge: "Populaire",
  },
  {
    id: 7,
    name: "Décortiqueuse de Riz",
    price: 40000,
    daily: 10400,
    category: "standard",
    image:
      "https://encrypted-tbn3.gstatic.com/licensed-image?q=tbn:ANd9GcT6B1jxKtRXEwXnvxBW740U4w7Jfi0eKyXyyBYcOwSTd_lkgNe59GJNBm66dEttHHd7pRy2pMv6_m5hieg",
    imageAlt: "Machine décortiqueuse de riz mobile en fonctionnement",
  },
  {
    id: 8,
    name: "Kit Solaire Domestique 150W",
    price: 48000,
    daily: 12480,
    category: "standard",
    image:
      "https://encrypted-tbn0.gstatic.com/licensed-image?q=tbn:ANd9GcRnqNfjCMlBXcXKp8xADOLNPkTTaTrhmtQWvLMRqRUt1tsJpO_prcjsGgQMgT0oS2KkRqbj3bGsCrwR7Jw",
    imageAlt: "Système solaire domestique avec onduleur mural et batterie",
  },
  {
    id: 9,
    name: "Moulin à Maïs Électrique",
    price: 55000,
    daily: 14300,
    category: "standard",
    image:
      "https://encrypted-tbn0.gstatic.com/licensed-image?q=tbn:ANd9GcTc2kzjwt_13YLgPUl21iBD2UsGxAXNAWuw530hY7lk6XSenRGulX2hxXDIlNtoCBwl0xOkmpY-8V-nBrM",
    imageAlt: "Moulin broyeur de céréales et maïs électrique",
  },
  {
    id: 10,
    name: "Panneau Solaire 200W",
    price: 62000,
    daily: 16120,
    category: "standard",
    image:
      "https://encrypted-tbn1.gstatic.com/licensed-image?q=tbn:ANd9GcSssivPynwKxpIkA62mk0smOycvgxaBjqZk-fC6OCiJ5Pz9TdPz2HEUy5sqCXhh6CKKbBq7BU_Ln1MQh6g",
    imageAlt: "Ensemble de panneaux solaires photovoltaïques",
  },
  {
    id: 11,
    name: "Presse à Huile de Palme",
    price: 70000,
    daily: 18200,
    category: "standard",
    image:
      "https://encrypted-tbn0.gstatic.com/licensed-image?q=tbn:ANd9GcQjcZ15AX7XNrjlXVGeLtdPtG7bJy2ArAxdv4fzckvgO2iD1hL__GlJ_Md7VSs0ihFUWvQnJBzFO05LC7Q",
    imageAlt: "Presse mécanique d'extraction d'huile agricole",
  },
  {
    id: 12,
    name: "Panneau Solaire 280W",
    price: 78000,
    daily: 20280,
    category: "standard",
    image:
      "https://encrypted-tbn2.gstatic.com/licensed-image?q=tbn:ANd9GcSWlkE7JRJn6fJvW1yqE7IGQUHJ74u1LVaAyPjX4UGbSnWT3yJ0OSDxbdUUVut5Y2---dL2iOKNaWlGxw8",
    imageAlt: "Installation de panneaux solaires haute puissance sur toiture",
  },
  {
    id: 13,
    name: "Tracteur Compact 4x4",
    price: 85000,
    daily: 22100,
    category: "standard",
    image:
      "https://encrypted-tbn0.gstatic.com/licensed-image?q=tbn:ANd9GcTVXDH21D4u7HvK9bBubr0qJU18aH1SWnx0yWKLmhHqYUjy9iknaEahYJSMJIHQhtXCVXG_GW0-5AC8E54",
    imageAlt: "Tracteur agricole compact 4x4 en activité",
  },
  {
    id: 14,
    name: "Kit Solaire 350W",
    price: 92000,
    daily: 23920,
    category: "standard",
    image:
      "https://encrypted-tbn2.gstatic.com/licensed-image?q=tbn:ANd9GcQS4SZZP0y6m4sPSHjriTlW7dHtGtJAyMzMTEe2UO4wTm7mNA8Wul6tanKO-aXsxLSz0tgaRs9gN80MtC4",
    imageAlt: "Kit panneau solaire complet avec régulateur de charge",
  },
  {
    id: 15,
    name: "Moissonneuse Batteuse",
    price: 100000,
    daily: 26000,
    category: "standard",
    image:
      "https://encrypted-tbn0.gstatic.com/licensed-image?q=tbn:ANd9GcSWGuqwR5Bq2EMUtv84uaOjaqvmWV-GDqJSc-PyD5CxBKrRCx6KSsaL7RJv4yfl9Pkp7mMg7Gh5TfNbLUk",
    imageAlt: "Moissonneuse-batteuse récoltant des céréales dans un champ",
  },

  // ==========================================
  // --- 10 VIP MACHINES (Windmills & Real Estate) ---
  // ==========================================
  {
    id: 16,
    name: "Éolienne Domestique 0.5kW",
    price: 100000,
    daily: 26000,
    category: "vip",
    image:
      "https://encrypted-tbn0.gstatic.com/licensed-image?q=tbn:ANd9GcQak5WsgcdMF9KoVXpqShghq5xim_OmCNA4hwPJSKI69_zcI7r2WE_OQVM644nI7trcFYkvKkbGZz5Wtdc",
    imageAlt: "Petite éolienne domestique installée dans un jardin résidentiel",
    badge: "VIP",
  },
  {
    id: 17,
    name: "Studio Moderne (Location)",
    price: 130000,
    daily: 33800,
    category: "vip",
    image:
      "https://encrypted-tbn0.gstatic.com/licensed-image?q=tbn:ANd9GcQjHAAJOqvgRPDQkria8Z9XAV9_iLbJYJjLTt7eHdmiHOBjDKU-a0VDpw4t8XGAFVQh4CeaeSMuWeQ309g",
    imageAlt: "Intérieur d'un studio moderne meublé avec cuisine ouverte",
  },
  {
    id: 18,
    name: "Éolienne 1kW avec Mât",
    price: 160000,
    daily: 41600,
    category: "vip",
    image:
      "https://encrypted-tbn1.gstatic.com/licensed-image?q=tbn:ANd9GcQMnWlCd95NPrYxxiWlgE4BUFmpQRe-d0Wq3PeWeapBgKOLUQE9QEWYroJxvjQOlp6-z1pIy5XCOnyQeFg",
    imageAlt: "Éolienne horizontale montée sur mât métallique",
  },
  {
    id: 19,
    name: "Maison Familiale 3 Chambres",
    price: 200000,
    daily: 52000,
    category: "vip",
    image:
      "https://encrypted-tbn3.gstatic.com/licensed-image?q=tbn:ANd9GcSZM7oTpf50u3AngEhA7EaEQ41ckcj_3y-x8bbbv3ngL3jHzPcyq9iYkAAgi3x4sNJrmtqwealFOKRr708",
    imageAlt: "Façade extérieure d'une maison familiale moderne avec jardin",
    badge: "VIP",
  },
  {
    id: 20,
    name: "Éolienne 2kW Commerciale",
    price: 240000,
    daily: 62400,
    category: "vip",
    image:
      "https://encrypted-tbn1.gstatic.com/licensed-image?q=tbn:ANd9GcRMOxw88D8b-_YG3JFLS9xlIVgAXOzv0DjiXGVltO7XDKMKGZyAzteEWUx30660x2Pfrp6W0hDIPfXrdSs",
    imageAlt: "Éoliennes commerciales de production électrique",
  },
  {
    id: 21,
    name: "Villa de Luxe avec Piscine",
    price: 280000,
    daily: 72800,
    category: "vip",
    image:
      "https://encrypted-tbn0.gstatic.com/licensed-image?q=tbn:ANd9GcSm9bdGgHZ3IQagUKOzWMPY9nuP51hd_4FaeyHFrMw0BKSyL0kpFAVvy5TWk60zx5JNbys2T3Zn9RYnqj8",
    imageAlt: "Villa contemporaine de luxe avec terrasse et piscine privée",
  },
  {
    id: 22,
    name: "Turbine Éolienne 3kW",
    price: 320000,
    daily: 83200,
    category: "vip",
    image:
      "https://encrypted-tbn3.gstatic.com/licensed-image?q=tbn:ANd9GcRpy1xxxuh4cKA0nmmZ-7Q7RytF34r1u7zHYK2fW0eQ9vFao0Gs0en8BJwRH0ORTFIpouB06_OZQZvmmGo",
    imageAlt: "Pales d'une turbine éolienne sous ciel bleu",
  },
  {
    id: 23,
    name: "Immeuble de Rapport (4 Apparts)",
    price: 360000,
    daily: 93600,
    category: "vip",
    image:
      "https://encrypted-tbn1.gstatic.com/licensed-image?q=tbn:ANd9GcR1dCZiSWTk1E56RVupJB0bluVrYMYBNll1oNsCJiN3Rze-A6gpiIg37lnf2A862rDCGjj1w3aJMbolxWk",
    imageAlt: "Façade extérieure d'un immeuble résidentiel locatif moderne",
  },
  {
    id: 24,
    name: "Éolienne 4kW Industrielle",
    price: 420000,
    daily: 109200,
    category: "vip",
    image:
      "https://encrypted-tbn0.gstatic.com/licensed-image?q=tbn:ANd9GcSW8DzP7eVh5XG618qi9F16A9qp5c3zxzkY2rWWBAxddlRnP6ecLxUkjFTGzFJHhTLhqQhyJjGKoozHbfk",
    imageAlt: "Grande éolienne industrielle vue en hauteur dans un parc éolien",
    badge: "VIP",
  },
  {
    id: 25,
    name: "Domaine Résidentiel Privé",
    price: 500000,
    daily: 130000,
    category: "vip",
    image:
      "https://encrypted-tbn0.gstatic.com/licensed-image?q=tbn:ANd9GcQ12hEVP3SXaXNt5kBmypF6YGWv2C_5LT2bizQ1NH9n1Pm7xSq2477OO_zAzxgL7YXPwdwTH2z07s-BkR8",
    imageAlt: "Domaine résidentiel privé de prestige en bord d'eau",
    badge: "VIP ELITE",
  },
];

const xofFormatter = new Intl.NumberFormat("fr-BJ", {
  style: "currency",
  currency: "XOF",
  minimumFractionDigits: 0,
});

export const formatXOF = (amount: number): string => xofFormatter.format(amount);

export const handleMachineImageError = (
  event: React.SyntheticEvent<HTMLImageElement>
): void => {
  const img = event.currentTarget;
  if (img.src !== FALLBACK_MACHINE_IMAGE) {
    img.src = FALLBACK_MACHINE_IMAGE;
  }
};