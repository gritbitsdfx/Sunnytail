import { GroomingService, ReviewItem, StoreProduct } from '../types/store';

export const HERO_IMAGE = {
  url: 'https://lh3.googleusercontent.com/aida/ALJJyrA-xJZO6JyMOHxX2xNzoj3qQWSdIJPKdRbAx7ZajH_w0Xhdf8hJsLDduUMZW-uViqE8aZHcr-FnYcWWZiIzoEh5_5B2X3hwKr3IkEdAeKD3wsfYHJjGD7-TPcHT4DPQrc6AuVrVRXLuyHNui2kHM_hm-q9CD9x2fC5UarOoj3GZsKubFgIw8ucge7mnWTnmYP2RfGp4k7OrFa_mH39wSwAr8L1UKDowJdKGSl4HPGvsrNzqWNQrIBUbpA',
  alt: 'Golden retriever puppy and tabby cat resting together on a warm oat-linen sofa',
};

export const GROOMING_IMAGE = {
  url: 'https://lh3.googleusercontent.com/aida/ALJJyrBgt2ghJ2D-NrPfF2M4tDEWI0C1kIytCxwQtou3yv3uPMFuprZmoqKVGALalLC6fJ2Fnv7AdWPOhy_-uYkRitIVZKUvGqfryXUliUYp_IqmOWQD9-T-rdvdKB4Zn3b-W0hdZvwhMtWKghDolXcQ0tgc_aSbdbf2wO1x8XFoRUFpjCaGL4uZ9WsEzcpqNBojSgUuKspTn1s9JJMHyPvWqqs_B45UbOac72dr0xMMo0U8cYqgixUCDX5E4Q',
  alt: 'Calm sunlit grooming studio with a groomer brushing an Australian Shepherd',
};

export const STORY_IMAGE = {
  url: 'https://lh3.googleusercontent.com/aida/ALJJyrDXZkFGtB2WC9wmDspajnuQYy9KqNpLV6KL6pq8PolR-OF5ANsKHfd7bJxjoK0arHMEo41p3nppTI-NIcEr7LEUzeCxYxcTclW43PNNWl3VQny24-rc-EPch3Q4APF69mGTjYH_UCBMEihUkblKYK80reeqyxK6iPeA6-BNMxpJ9bq5PMXafmieOSncHwybBHzHyHjopgy9xnkqDC52nO_md2Kk2LuERZ-s5OHV1uMfyoq1T41YLERbx9rgYQBWkg',
  alt: 'Sunnytail Goods founders Claire and Mateo in their sunlit neighborhood pet shop with their golden retriever',
};

export const STARTER_BUNDLES: StoreProduct[] = [
  {
    id: 'bundle-puppy-welcome',
    name: 'Puppy Welcome Bundle',
    category: 'Dog Starter Kit',
    price: 94.0,
    summary: 'Soft cotton rope leash, ceramic slow-feeder bowl, adjustable collar, and salmon training bites.',
    description:
      'Designed with first-week adopters in mind, this four-piece welcome bundle brings together calm walk gear, gentle mealtime pacing, and single-ingredient training rewards at 15% savings.',
    petType: 'dog',
    imageUrl:
      'https://lh3.googleusercontent.com/aida/ALJJyrBcAa7IqkE6oOuTPSEBZyueOkNsC1FE2gpq1dcjARFDTvmvjUhoM2INTBcFTWZM_GKdsc1zNdJimTuRP_5FPEM06HsYQTqIrWyXX4si7wqfdI9KmK5Eh1Zritu2kRFujcI6qMsdMfUjoulLJ2nQ0zUCiFObMaZhPWL4Z7eo_BUxOk098qwqva1cTL5AH3EGoR-qF8HppiDs00Yx1QvteTSe3t9aHLHf4VKd1lF2QlWbB401-jtDwTS3hdw',
    imageAlt: 'Puppy Welcome Bundle with braided leash, ceramic bowl, collar, and treats',
    fallbackIcon: 'pets',
    variants: ['Small (8–18 lbs)', 'Medium (18–40 lbs)', 'Large (40+ lbs)'],
    details: [
      'Saves $18 compared to individual purchase',
      'Lead-free glazed ceramic bowl, dishwasher safe',
      'Vet-checked single-ingredient Wild Salmon Bites',
    ],
    isBundle: true,
    savingsBadge: 'Save $18',
    ctaLabel: 'Explore Puppy Kit',
    includedItems: [
      'Meadow Braided Cotton Rope Leash (6 ft)',
      'Glazed Ceramic Slow-Feeder Bowl',
      'Soft-Webbing Adjustable Collar with Brass Clasp',
      'Wild Salmon Freeze-Dried Training Bites (4 oz)',
    ],
  },
  {
    id: 'bundle-kitten-cozy',
    name: 'Kitten Cozy Starter Kit',
    category: 'Cat Starter Kit',
    price: 78.0,
    summary: 'Woven sisal scratcher pad, organic catnip felt mice, whisker-friendly bowl, and knit nap blanket.',
    description:
      'Help a newly adopted kitten or shy rescue cat settle into their new home with sensory enrichment, stress-free whisker-friendly dining, and a washable cotton-knit comfort blanket.',
    petType: 'cat',
    imageUrl:
      'https://lh3.googleusercontent.com/aida/ALJJyrDh4ObuSdTHi_VBulnqL4QTgYhU6-cQsZcoOd58-4_ShAx4WZLojAval13rCnAEZyArO4AaMEKBqVWtN2Egq5fzMjjVRUraqpG9Y7XXJgTb2NuLtPxbmznUt0WyUPTRbZbPTVqVcYbpIGOou-utzCRUvYdAa7pXu-UKDQfU_HROggcOt980_IkQBpwbmlcw2tMKxhdfXD0JClhgk4Jq5dV3dRJRzcGnDdqtQiLRwn-heO6ZKxaogFhphORgWQ',
    imageAlt: 'Kitten Cozy Starter Kit with sisal scratcher, felt toys, ceramic dish, and knit blanket',
    fallbackIcon: 'cruelty_free',
    variants: ['Oat & Sage Set', 'Terracotta & Cream Set'],
    details: [
      'Saves $14 compared to individual purchase',
      'Low-profile ceramic dish prevents whisker fatigue',
      '100% natural woven sisal and organic catnip',
    ],
    isBundle: true,
    savingsBadge: 'Save $14',
    ctaLabel: 'Explore Kitten Kit',
    includedItems: [
      'Natural Woven Sisal Scratcher Pad',
      'Set of 3 Organic Catnip Wool Felt Mice',
      'Wide Ceramic Whisker-Friendly Dish',
      'Breathable Cotton Knit Nap Blanket',
    ],
  },
];

export const BEST_SELLER_PRODUCTS: StoreProduct[] = [
  {
    id: 'prod-rope-leash',
    name: 'Meadow Rope Leash',
    category: 'Walks & Gear',
    price: 34.0,
    summary: 'Soft-grip braided cotton, 6ft',
    description:
      'Hand-whipped from double-braided organic cotton cord with solid brushed-brass hardware. Gentle on hands during puppy leash training and weather-treated for rainy Maplewood mornings.',
    petType: 'dog',
    imageUrl:
      'https://lh3.googleusercontent.com/aida/ALJJyrAqLlZsVa_dghjcAttWpgiw6L1QBaUwMTpGN2fbhtxV0lpR8zUiNudHudW1-DFTAG9MQM0ggeInlOEAR5P-6Wonea6tWGyHuJL2hrj48gi5ZiCXAQzPErr7Qb6h2yj_AUHisXZMN6AOGq8B_tzm1w64F50cPHXPg8fjqAqiHAafOCuo_1Pr4LNjOzGmxR_H1c1jXOJBlFHAih_ltxKf8MA4bMkWu_bOTFXoueR7slSOMzrXyitg0o4jmUs',
    imageAlt: 'Meadow Rope Leash in forest green and warm clay',
    fallbackIcon: 'hiking',
    variants: ['Forest & Clay · 6ft', 'Sage & Oat · 6ft', 'Forest & Clay · 4ft Traffic'],
    details: [
      'Tensile-tested solid brass swivel snap',
      'Built-in O-ring at handle for waste bag pouch',
      'Machine washable in cold water, air dry',
    ],
  },
  {
    id: 'prod-ortho-bed',
    name: 'Cloud Nine Ortho Bed',
    category: 'Sleep & Comfort',
    price: 88.0,
    summary: 'Washable linen cover, memory foam',
    description:
      'Supportive CertiPUR-US orthopedic foam topped with a breathable oat-linen cover and sage piping. Low-entry bolster keeps joints cushioned for growing pups, senior dogs, and curling cats.',
    petType: 'all',
    imageUrl:
      'https://lh3.googleusercontent.com/aida/ALJJyrDCwHYxzzFpIEZCxUCj8UnQZsMTgiFuJDJI-LlKpiGS06S0j1Vj6T78rsPQLdpP4LNaejwWPXxNKmJTfjUKeMuEhJuQgmxw3PmFVvmZ2lsZIdWDX9xxbdMs_2O3nmiyoHZDfnSVE4uZ6kmyLn1OY9H-EqxZu7UTMlpb0I27LCJeEsXlHhITiNIsyPSrg_wntUaddstv9SHXJ5DY3owGAbHKIK1R32Vgcdq-zKEm_EKwRoijNoY_NcNs1g',
    imageAlt: 'Cloud Nine Ortho Bed in oat beige with sage piping',
    fallbackIcon: 'bed',
    variants: ['Small (24" × 18")', 'Medium (32" × 24")', 'Large (40" × 30")'],
    details: [
      'Removable zippered Belgian-blend linen cover',
      'Water-resistant inner liner protects foam core',
      'Non-slip woven canvas base',
    ],
  },
  {
    id: 'prod-snuffle-mat',
    name: 'Terra Snuffle Mat',
    category: 'Enrichment',
    price: 26.0,
    summary: 'Food-grade silicone, slow-feeding',
    description:
      'A calming textured foraging mat crafted from BPA-free food-grade silicone. Ideal for slowing down eager eaters, hiding freeze-dried treats, or soothing rescue pets on rainy afternoons.',
    petType: 'all',
    imageUrl:
      'https://lh3.googleusercontent.com/aida/ALJJyrBJothH7HVc9DvNEVRIjpsdYebTOjOdeLXqagEB64oDATYmZxXwaLvVd-dPdpbQHukYt-fbWrP_D-yZbBd1sr4K3wzFV3PFm4J-KMw0JdwpqHsZCW_SNjeKw_D_cra1g1Apjl6UklG4S_jGWnvNQQXcf5N4FxeindLssjHEgBzQNBOHXaFPqIh-c-QOq5iuqvQwbyD0WJMUM0gApByqAbO_1KwVbgsy42E_hvX3Z6EACtfHUOkItL1LKJCdFv-u',
    imageAlt: 'Terra Snuffle and Lick Enrichment Mat',
    fallbackIcon: 'toys',
    variants: ['Terracotta', 'Sage Leaf', 'Warm Oat'],
    details: [
      '100% BPA-free, phthalate-free food-grade silicone',
      'Suction base grips tile and hardwood floors',
      'Top-rack dishwasher safe and freezer friendly',
    ],
  },
  {
    id: 'prod-salmon-bites',
    name: 'Wild Salmon Bites',
    category: 'Treats',
    price: 18.5,
    summary: 'Single-ingredient freeze-dried, 4 oz',
    description:
      'Pure wild-caught Pacific salmon gently freeze-dried in small batches to lock in omega-3 fatty acids and natural aroma. Soft enough to break into pea-sized rewards for puppies and cats.',
    petType: 'all',
    imageUrl:
      'https://lh3.googleusercontent.com/aida/ALJJyrBonP_qsCdif5k8sf1XveEoFSUQZ05h19VNzcdyIxIpmIR-3j55UID3ldYrGGbNLhPdiR-euo3qvVs9Ji8Ccz3ZGTELkKRKxcgOeIRV3RnEQi-krHG4UsBSyaWB5kvXLlatRppSPtMyQs-vWuPb8iCZoz8EUsHLTgoRgvezG1G1XTkB10S8Jw1h-e1TjdaQzUV25UocSObFi0nRuiFju-gM3b2CgHY32pH4Alce5alBxVENgqAA8ugthYPdGZU',
    imageAlt: 'Wild Salmon Freeze-Dried Bites pouch',
    fallbackIcon: 'restaurant',
    variants: ['4 oz Pouch', '8 oz Value Jar'],
    details: [
      'Vet-approved 100% single-ingredient wild salmon',
      'Zero fillers, grains, glycerin, or preservatives',
      'Suitable for both dogs and cats',
    ],
  },
];

export const EXTENDED_PRODUCTS: StoreProduct[] = [
  {
    id: 'prod-sisal-scratcher',
    name: 'Maplewood Sisal Scratcher',
    category: 'Enrichment',
    price: 32.0,
    summary: 'Flat & angled woven sisal pad',
    description:
      'Tightly loomed natural agave sisal wrapped around a kiln-dried beechwood frame that doubles as a lounge ramp or flat floor scratcher without shedding messy cardboard.',
    petType: 'cat',
    imageUrl: STARTER_BUNDLES[1].imageUrl,
    imageAlt: 'Woven sisal cat scratcher pad in natural fiber',
    fallbackIcon: 'cruelty_free',
    variants: ['Natural Sisal · Standard', 'Natural Sisal · Wide'],
    details: [
      'Zero-flake woven agave sisal surface',
      'Non-skid cork feet protect hardwood floors',
      'Includes pinch of organic Oregon catnip',
    ],
  },
  {
    id: 'prod-whisker-bowl',
    name: 'Stoneware Whisker Dish',
    category: 'Dining',
    price: 24.0,
    summary: 'Shallow lead-free ceramic, 1.5 cup',
    description:
      'Wheel-thrown style matte stoneware with a wide, gentle curve that prevents whisker fatigue in cats and small-muzzle dogs.',
    petType: 'cat',
    imageUrl: STARTER_BUNDLES[1].imageUrl,
    imageAlt: 'Shallow glazed stoneware pet dish in warm cream',
    fallbackIcon: 'ramen_dining',
    variants: ['Warm Oat Glaze', 'Forest Moss Glaze'],
    details: [
      'Lead-free & cadmium-free food-safe ceramic',
      'Weighted base resists tipping',
      'Dishwasher & microwave safe',
    ],
  },
  {
    id: 'prod-oat-shampoo',
    name: 'Botanical Oat Wash',
    category: 'Grooming Care',
    price: 22.0,
    summary: 'Chamomile & colloidal oatmeal, 12 oz',
    description:
      'The exact gentle formula used in our Maplewood grooming studio. Soap-free, pH-balanced cleanser formulated for sensitive puppy skin and dry coats.',
    petType: 'all',
    imageUrl: GROOMING_IMAGE.url,
    imageAlt: 'Botanical oat pet shampoo from Sunnytail grooming studio',
    fallbackIcon: 'spa',
    variants: ['Unscented Sensitive', 'Light Chamomile & Lavender'],
    details: [
      'Tear-free, sulfate-free, and paraben-free',
      'Rich in colloidal oatmeal and aloe leaf juice',
      'pH-balanced specifically for canine and feline skin',
    ],
  },
  {
    id: 'prod-brass-collar',
    name: 'Maplewood Webbing Collar',
    category: 'Walks & Gear',
    price: 28.0,
    summary: 'Cushioned organic cotton, brass D-ring',
    description:
      'Lightweight, fray-resistant cotton webbing collar paired with our Meadow Rope Leash tones. Easy slide adjuster grows comfortably with young pups.',
    petType: 'dog',
    imageUrl: STARTER_BUNDLES[0].imageUrl,
    imageAlt: 'Adjusted cotton webbing dog collar with brass buckle',
    fallbackIcon: 'pets',
    variants: ['XS (8–12")', 'S (11–16")', 'M (14–20")', 'L (18–26")'],
    details: [
      'Solid cast brass buckle and ID tag ring',
      'Soft brushed inner edge prevents neck rubbing',
      'Pairs cleanly with Meadow Rope Leash',
    ],
  },
];

export const GROOMING_SERVICES: GroomingService[] = [
  {
    id: 'groom-first-bath',
    title: 'First-Bath Intro',
    duration: '45 min',
    price: 45,
    petType: 'dog',
    description:
      'A gentle, confidence-building introduction for puppies under 6 months or newly adopted rescues. Includes warm oatmeal rinse, towel wrap, low-noise blow-dry, and paw pad tidy.',
    includes: [
      'Botanical colloidal oat shampoo & warm soak',
      'Ear cleaning & tear-stain wipe',
      'Gentle nail tip buffing & positive treat breaks',
    ],
  },
  {
    id: 'groom-full-coat',
    title: 'Full Coat Refresh',
    duration: '90 min',
    price: 85,
    petType: 'dog',
    description:
      'Complete one-on-one coat care with zero kennel waiting. Tailored brush-out, de-shedding conditioning mask, breed-natural trim, and sanitary tidy.',
    includes: [
      'Deep-conditioning botanical bath & blow-out',
      'Full-body scissoring or clip & undercoat brush',
      'Nail trim, paw balm & ear hygiene check',
    ],
  },
  {
    id: 'groom-cat-trim',
    title: 'Cat Quiet Trim',
    duration: '60 min',
    price: 70,
    petType: 'cat',
    description:
      'Held during dedicated feline-only quiet hours with soft Feliway diffusers and no barking dogs in the studio. Ideal for long-haired coats or nail maintenance.',
    includes: [
      'Waterless foam or calm warm rinse option',
      'Gentle de-matting & belly/sanitary trim',
      'Precision claw tip trim & ear wipe',
    ],
  },
];

export const ADOPTER_REVIEWS: ReviewItem[] = [
  {
    id: 'rev-maya',
    title: 'Everything we needed for day one',
    body: "The Puppy Welcome Bundle saved us three separate trips, and the groomer was so gentle for Milo's very first bath.",
    author: 'Maya R. · Adopted Milo, 12 wks',
    rating: 5,
  },
  {
    id: 'rev-daniel',
    title: 'Our rescue cat actually loves the carrier',
    body: 'The knit nap blanket and sisal scratcher helped Juniper settle in within two days. Same-day local delivery was a lifesaver.',
    author: 'Daniel K. · Adopted Juniper, 1 yr',
    rating: 5,
  },
  {
    id: 'rev-priya',
    title: 'Best rope leash we have owned',
    body: 'Six months of rainy morning walks and the Meadow Rope Leash still looks brand new. Worth every penny.',
    author: 'Priya S. · Dog parent to Barnaby',
    rating: 5,
  },
];
