/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { Product, Review } from './types';

export const REVIEWS: Review[] = [
  {
    id: 'rev-1',
    rating: 5,
    text: '"El ambiente es tan cuidado como el propio café. Un refugio perfecto para empezar el día con intención."',
    author: 'Elena R.',
    role: 'Diseñadora'
  },
  {
    id: 'rev-2',
    rating: 5,
    text: '"No es solo café, es artesanía líquida. Se nota el respeto por el origen en cada sorbo del Cold Brew."',
    author: 'Marc V.',
    role: 'Escritor'
  },
  {
    id: 'rev-3',
    rating: 5,
    text: '"Sus croissants son los mejores que he probado fuera de París. El maridaje con el latte es simplemente perfecto."',
    author: 'Sofia T.',
    role: 'Crítica Gastronómica'
  }
];

export const FEATURED_PRODUCTS: Product[] = [
  {
    id: 'prod-featured-1',
    name: 'Velvet Latte',
    price: 5.50,
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuDLR3k-937KFKZSEXA7Q0BVDjlIGlKFS2plPhXhh4Bc3SHDARM1GxlvNQtLkerSlc0zvwhV-nf3ChJe7hKsNZpk93zyIHmS1QlDfvvpVERx3AVdefyJhZ0qO7S1f4wdGN93kVlJnEc43Hb85Ypm1wYW5siO4bLIdNneCs8dVMHjIT6sm0PjrxG5VC5hssoCTp4TcU5eKWvGCYqp9McR7zbyXRwLaIV5EeZ5s07Xd7Z_VcrRGdB-PRyUaMHlzm8FQpu6Gh9TySW8oOg',
    description: 'Suave espresso artesanal coronado con una sedosa capa de espuma micro-texturizada preparada a la perfección.',
    category: 'Bebidas',
    subcategory: 'Latte',
    origin: 'Chiapas, MX',
    roast: 'Medio',
    bodyDetail: 'Sedoso',
    aromaDetail: 'Dulce',
    customizable: true
  },
  {
    id: 'prod-featured-2',
    name: 'Signature Cold Brew',
    price: 6.00,
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuD6NuQrsYlzFR8-WiALs9iwtfelQcH1qDRVC2J1VOoHuekQTJPcgm2cx40aMzrCmu0OPdWDBmhPz9tPT2RUv7-1ggg7J0V0-fWWgBvqlLzF6ZBtwsmQLszey075Y7KyDKeDk-vgOiLHSfKP1Vh7qHyDbyd-feasMXhgQ2t06UdKHcJ6M1IRxK4-Y0KGc2GieXHqvjkNisD5YkhGXG1abVH_rdfAPUyY-EYpgoSiQlJgyqtT49Cc7xgGEwjjxGw3TQSn7DVWXT6FEqk',
    description: 'Café infusionado en frío durante 18 horas para extraer la máxima dulzura y notas de cacao con una acidez sumamente baja.',
    category: 'Bebidas',
    subcategory: 'Cold Brew',
    origin: 'Huehuetenango, GT',
    roast: 'Medio-Oscuro',
    bodyDetail: 'Ligero & Refrescante',
    aromaDetail: 'Cacao & Nuez',
    customizable: true
  },
  {
    id: 'prod-featured-3',
    name: 'Butter Croissants',
    price: 4.50,
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuCrg9EVuzoqy2knGpn4Cu1msbtLoTvDcfZ_DzmDzzLSLBxywwrPOPpCSbFfkw5rWb_cnBwduDpYeJy8WmaHaqBdS6co3bUkEv5VNjI-ES-SZEK6NiUPHJ146MBXKHPW5rcH7e3LSIk8Sq9xPSjPxnyTMNzF1Q1een-V-hUqsc79bypR5WVvpFiVRwzBS14KjOBtkbhwHrPyz2FyQOu8KdIZa4NikA5sfv5oewFs2o34pREE2YSqxxca3Xkz1_RLJ57FbG22abayTH0',
    description: 'Croissant clásico francés de pura mantequilla, elaborado artesanalmente con capas finas, crujientes e increíblemente hojaldradas.',
    category: 'Comida',
    customizable: false
  }
];

export const ALL_PRODUCTS: Product[] = [
  {
    id: 'prod-1',
    name: 'Espresso Ritual',
    price: 3.50,
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuAD_XtOcytFBMfPPD344Sk2TVVJYr4Oxg2-PNDOOUwtoILRmrx-K4K7vMWN_uOhvHW2_vFXR8TlgwUQlk71zVqpPyIfv5LOCPpg3z4EMyXw6ySMq5udRm5LT3fHaISWMeBhKdA12OBcuNK4AZkm-mhwgENPkAqUXVTOcb4Acul8XjQox5XYGbzTJyYh_gHhiLzkyQv2QEavcPgvc1sCiYajklrGKRNtyDSftQSLKBBAt6iKDAJD1Siv7Z_psDKs5shQ6Wg-nsO9zpQ',
    description: 'Un shot concentrado de nuestro espresso de origen único, con una crema densa y equilibradas notas cítricas y achocolatadas.',
    category: 'Cafés Calientes',
    subcategory: 'Espresso',
    origin: 'Oaxaca, MX',
    roast: 'Medio',
    bodyDetail: 'Robusto / Denso',
    aromaDetail: 'Chocolate Amargo & Mandarina',
    customizable: true
  },
  {
    id: 'prod-2',
    name: 'Latte de Terciopelo',
    price: 5.25,
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuB7mVFnCvwSsbwB6nUNeGxLJq_8jFmi_1WpO0LU1RPW5e0-IpnHvvSJunSu0b5YjCKVo4fbcf7itULz5dz-zityoQKdQA7u8IBaulMOjtAPjFkGUKaQelSs5C5eCwE48ACAf1CfLLDj7BsyFSQJCm3Ixc99QgFPll2EfT8lKqgwAJNZBQCTqa1wK2ZETNJe6PYb3v15s-xe9iNKGf2X_WpSyZN_9IaC2mo6d6aB4TWRe5m-i1CuPwa2lLtP7AFRNLo4hFHE6bLeh3k',
    description: 'Suave y cremoso latte elaborado con nuestro espresso de la casa y leche finamente texturizada por baristas expertos.',
    category: 'Cafés Calientes',
    subcategory: 'Latte',
    origin: 'Chiapas, MX',
    roast: 'Medio',
    bodyDetail: 'Sedoso',
    aromaDetail: 'Dulce / Almendra',
    customizable: true
  },
  {
    id: 'prod-3',
    name: 'Nitro Cold Brew',
    price: 6.00,
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuC2F4s2egBuh8ziOBu010_dMNNT7IZmdebtQH3DtxpNYy_OqoTq8XX4nSPZAFC51X9WisXrde6iCfYdXs64gsEL8e8tLbOfdgMXs6B8J1ymH_iIpAzJhjhTw74Nz34jclRHZk5Muou8CH7h-UoZhUXcA3nn-m-hEITH6gh33rIKdL25eWKeJq_7oFaZlt_7ctwMtZT-q2lzUK4yX_ahVSGgrAStVF2i4Epc_waZITJUvS88ZPdjLiHUuREI9REzAukdMXHePxAZAu4',
    description: 'Nuestro Cold Brew clásico infundido con nitrógeno para darle una textura de cascada cremosa, cuerpo espeso y corona densa.',
    category: 'Cafés Fríos',
    subcategory: 'Cold Brew',
    origin: 'Huehuetenango, GT',
    roast: 'Medio-Oscuro',
    bodyDetail: 'Espeso & Cremoso',
    aromaDetail: 'Miel & Nuez',
    customizable: true
  },
  {
    id: 'prod-cold-extra',
    name: 'Iced Americano Shaked',
    price: 4.25,
    image: 'https://images.unsplash.com/photo-1517701604599-bb29b56509db?auto=format&fit=crop&q=80&w=600',
    description: 'Espresso de especialidad agitado con hielo y agua purificada, resultando en una bebida refrescante con acidez limpia.',
    category: 'Cafés Fríos',
    subcategory: 'Cold Brew',
    origin: 'Oaxaca, MX',
    roast: 'Medio',
    bodyDetail: 'Cuerpo Ligero',
    aromaDetail: 'Frutos de Mañana',
    customizable: true
  },
  {
    id: 'prod-4',
    name: 'Flat White Origen',
    price: 4.75,
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuB_uXUs71mlqwd3-gJpXCLowlT8bgUQaO9ruprGDDydpxf5KCljLj-uekCscBb_fkLszKNZ4yoJpMMCFbetliX0xLfncliSORZh823Yd4Mu79PuBqEpDKprY8zOoginjaBzXPXvlCce1TfxhmHcC4LKSInRcD7ZmTt0EpE6Ih99JrBO1jQnb7WBEmHHVsK7uBPeXZzY6uLZHgGPOI3a8-vX-uEycj4cyoSZGx1tikxITuVfii9nuZOkYTd9D4DJSUp33hztqXSQ6cI',
    description: 'Doble shot de espresso corto ristretto combinado armoniosamente con una capa delgada de leche texturizada de textura aterciopelada.',
    category: 'Cafés Calientes',
    subcategory: 'Latte',
    origin: 'Sidamo, ET',
    roast: 'Claramente Medio',
    bodyDetail: 'Fluido / Denso',
    aromaDetail: 'Frutos Rojos & Caramelo',
    customizable: true
  },
  {
    id: 'prod-5',
    name: 'Mocha Silvestre',
    price: 5.50,
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuDzGlZXecAdZ2nw46EkSr85zhrRHyVD4QjNqB7OSP6t1z8Ye4fMG9foJAuSHpZG3xKVPmLk1fyOpDgzbMFoGZmjScomGuYnl8Nw8hJ1qXFsB6z_cxGhs-az9eGKqjw1ZlAuyzTp1alwtDuV79q6lifoq9_gRXdNgwecA5wZ0AtiNBXfHX-UXsds-ovmDmLhluBEf_F9-kBURHrLyKMN8shPP4LWQDx84IK28T8WqHRFuJSHdzRRK37woJssYcRlnKonQE8vBpqMVgc',
    description: 'Rica combinación de chocolate oscuro artesanal de origen, espresso, leche texturizada y una suave corona de cacao en polvo y salsa.',
    category: 'Cafés Calientes',
    subcategory: 'Cappuccino',
    origin: 'Oaxaca, MX',
    roast: 'Medio',
    bodyDetail: 'Sedoso & Pesado',
    aromaDetail: 'Cacao Pura & Vainilla',
    customizable: true
  },
  {
    id: 'prod-6',
    name: 'Macchiato Puro',
    price: 4.00,
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuCuGHqC6H8qd3kyLF0Oaz5noumshm_TN9ajhfSx6Bg5yR7lxuRcbyN8vmlNkgtLuYyr03IbuU8KQPrCrBWgg16ux7jWBakZcbFaxEgPTdanjTuEqZKOpfz9JQxSDt16FvDiWQZk0cxZiBRH2NEKf39b4xDZzW4-pToKYHC4Vw9qR7vD_g6-_ru04_3IEVmcpxiYKashHpzY08W1qMSFnFU-fOj9H2k7xkcDoexOiiSpkGVXwWCFfp3mg9VMplH44of2CHwg8Jsc63E',
    description: 'Doble shot de espresso marcado con una cucharada sutil de nuestra sedosa espuma de leche caliente para suavizar el remate.',
    category: 'Cafés Calientes',
    subcategory: 'Espresso',
    origin: 'Nariño, CO',
    roast: 'Medio-Claro',
    bodyDetail: 'Intenso & Sedoso',
    aromaDetail: 'Caramelo & Jazmín',
    customizable: true
  },
  {
    id: 'prod-7',
    name: 'Caramel Latte',
    price: 6.50,
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuA3eAcriAnSnk7S9ksWACJLZgWNikl_8S1TsKAenXSRhubOUvTUgE521clTqwll8tY3mIjVoBmXkYzd6jCvujHno-RSWYg9lPkXOlKsJ5Q-INCioTbgB2H5igjjQTKHMYAEmPA57yWkS4BgKqjUEg1xHcZumkD57dsoCNmeUXns52vrep8epUwDcedZWJhOEdZZMarWcFt7RZouRs5n637cSxgSKKJxPkUwarVxRl-jfqHQ_dSPYq44EiWJQx-z_WBKgVJl5wBMZ-c',
    description: 'Nuestra mezcla artesanal de espresso intenso, leche suave y un toque sedoso de caramelo casero. Una experiencia equilibrada.',
    category: 'Cafés Calientes',
    subcategory: 'Latte',
    origin: 'Chiapas, MX',
    roast: 'Medio',
    bodyDetail: 'Sedoso',
    aromaDetail: 'Dulce/Tostado',
    customizable: true
  },
  {
    id: 'prod-frape-1',
    name: 'Caramel Ritual Frappé',
    price: 6.75,
    image: 'https://images.unsplash.com/photo-1572490122747-3968b75cc699?auto=format&fit=crop&q=80&w=600',
    description: 'Frappé ultra cremoso mezclado con espresso intenso, rico caramelo de la casa, leche fresca y una sublime corona de crema batida.',
    category: 'Frappés',
    subcategory: 'Frappé',
    origin: 'Chiapas, MX',
    customizable: true
  },
  {
    id: 'prod-frape-2',
    name: 'Suave Cocoa Frappé',
    price: 6.50,
    image: 'https://images.unsplash.com/photo-1579888074090-39bc7a07d9cb?auto=format&fit=crop&q=80&w=600',
    description: 'Bebida granizada con chocolate gourmet, notas finas de espresso de especialidad, crema batida sedosa y lluvia de cacao.',
    category: 'Frappés',
    subcategory: 'Frappé',
    origin: 'Oaxaca, MX',
    customizable: true
  },
  {
    id: 'prod-tea-1',
    name: 'Matcha Ceremonial Calma',
    price: 5.75,
    image: 'https://images.unsplash.com/photo-1536256263959-770b48d82b0a?auto=format&fit=crop&q=80&w=600',
    description: 'Té verde matcha de grado ceremonial puro del Japón, emulsionado a mano con leche de avena vaporizada para un ritual reconfortante.',
    category: 'Tés e Infusiones',
    subcategory: 'Té',
    customizable: true
  },
  {
    id: 'prod-tea-2',
    name: 'Ritual Chai Latte de Oriente',
    price: 5.50,
    image: 'https://images.unsplash.com/photo-1576092768241-dec231879fc3?auto=format&fit=crop&q=80&w=600',
    description: 'Té negro especiado con cardamomo molido, astillas de canela, notas de jengibre y clavo, calentado suavemente con cremosa leche de avena.',
    category: 'Tés e Infusiones',
    subcategory: 'Té',
    customizable: true
  },
  {
    id: 'prod-food-1',
    name: 'Croissant de Mantequilla',
    price: 4.50,
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuCrg9EVuzoqy2knGpn4Cu1msbtLoTvDcfZ_DzmDzzLSLBxywwrPOPpCSbFfkw5rWb_cnBwduDpYeJy8WmaHaqBdS6co3bUkEv5VNjI-ES-SZEK6NiUPHJ146MBXKHPW5rcH7e3LSIk8Sq9xPSjPxnyTMNzF1Q1een-V-hUqsc79bypR5WVvpFiVRwzBS14KjOBtkbhwHrPyz2FyQOu8KdIZa4NikA5sfv5oewFs2o34pREE2YSqxxca3Xkz1_RLJ57FbG22abayTH0',
    description: 'Pastel de hojaldre horneado diariamente con mantequilla normanda premium seleccionada por su inmenso sabor.',
    category: 'Panadería',
    subcategory: 'Panadería',
    customizable: false
  },
  {
    id: 'prod-bakery-extra',
    name: 'Muffin de Blueberries & Lavanda',
    price: 4.00,
    image: 'https://images.unsplash.com/photo-1607958996333-41aef7caefaa?auto=format&fit=crop&q=80&w=600',
    description: 'Esponjoso muffin horneado con arándanos frescos silvestres y un sutil rocío aromático de lavanda del huerto.',
    category: 'Panadería',
    subcategory: 'Panadería',
    customizable: false
  },
  {
    id: 'prod-food-2',
    name: 'Trufas Rituales',
    price: 12.00,
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuD2aKVezzly00GA4v_lXedqNT24z-tG8Qm2IvmXoj_G9zqgVKguduqhLbkHkXqmTgeRWYQMdKKQIZ1ePw22E-FVApf_qB1HQFDFQ4GyifWSN24Lh1vRCpQehg2Z0V3-o1uSXLUYAw20e3z63ifNj4LM7WUP7EvinzhHbQA0shPu_VVKT06wf-q6F3XUPmC6-59vy6MyYDCka9xF8twDmEFRtUZjYpuRCdjHV07cmYgol0rX1gZVf9pwt_ZcqmxgJDRsUPuulYQK8dI',
    description: 'Una exquisita colección de trufas de chocolate oscuro de origen, elaboradas artesanalmente con coberturas variadas y destellos dorados.',
    category: 'Postres',
    subcategory: 'Postre',
    customizable: false
  },
  {
    id: 'prod-dessert-extra',
    name: 'Cheesecake de Espresso Origen',
    price: 7.50,
    image: 'https://images.unsplash.com/photo-1533134242443-d4fd215305ad?auto=format&fit=crop&q=80&w=600',
    description: 'Rebanada cremosa veteada artesanalmente con reducción concentrada de nuestro Espresso Oaxaca y costra crujiente de galleta.',
    category: 'Postres',
    subcategory: 'Postre',
    customizable: false
  },
  {
    id: 'prod-seasonal-1',
    name: 'Matcha Lavándula',
    price: 5.75,
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuALPpp9kNGyGxCR4IbQOYAX3QUXbmuwvbaSqZtJdxZA7yZ_18GRKnJA5jBdTVZWArErmoAR_ITzoNUyJvO5wsMEy6PLfuibqfcCFWKYAPkkwlJDD9QlQzDyBG6SBcxSGTmdOZp8AR9ylEVgle2KjDKizXsdcgGIu_1DCAdCrOO3M8r7UnPRBrt4G0-oYauXNWuITT22Kml63iydhBPivuhUb0RLxfyxQrbFoLLmaoczIv_b0fq2XZChQoSMPj0ZuQtNxU8rA23euvQ',
    description: 'Té verde matcha de grado ceremonial combinado con un sutil sirope casero de lavanda orgánica y leche de avena fría.',
    category: 'Bebidas de Temporada',
    subcategory: 'Té',
    customizable: true
  },
  {
    id: 'prod-seasonal-2',
    name: 'Pumpkin Spice Ritual',
    price: 6.50,
    image: 'https://images.unsplash.com/photo-1544787219-7f47ccb76574?auto=format&fit=crop&q=80&w=600',
    description: 'Fórmula secreta de otoño combinando espresso de la casa, sirope rústico de calabaza moscada, jengibre y sedosa espuma texturizada.',
    category: 'Bebidas de Temporada',
    subcategory: 'Latte',
    customizable: true
  }
];

export const COFFEE_BAGS_AND_MUGS = [
  {
    id: 'upsell-croissant',
    name: 'Artisan Croissant',
    price: 4.00,
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuAFlSeoix0Og3z_Efovnde7oVfbQ8UmdWgVOwFjm-AXYMVvUqX2Jpj0o_0dZtAo3K5bML5cryKBKSrZtBMz2w9VSyddm5Z3qlGc2ZhK1Gbh0opVbgEcUPDwP5uPWR-pq4ZMB93miXf5bt6laC4H7u1zslsDlM_p_W9DWvdtg-JeFqMhDrD3FyZx-hb3EeGsqtR3esNFZvMuGjmHgkXrbi4ybWKrClvVw2OVzMW4fVr1reaiLZylgZ2b7r8ugSdPpW_vv6w_2bsOmpk',
  },
  {
    id: 'upsell-travel-cup',
    name: 'Ceramic Travel Cup',
    price: 32.00,
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuCXoazZsjIQpfwEkVByZnvJ3shE1V8o1zdToHnRdt5tC77kLzXyt39OOtz9kTIUDCkshqZJU_1OBL4oU8Cw50mMsElMwm9-b73BF0QGuyiyygR1DUTLKx4szLRQvcyBytikRoSKKf5MyjAtoK8JFJsLC6OvZnh88DtQb3vrdtia4tSgWAJyOeIQg_z702mhJiEu6G3UimHzE0TVUNvsqRfZldbqZP83U0V5Xcme71JOa-DzGRhZFEwwYqqRE4PX8g27zmSIyKcmeeY',
  },
  {
    id: 'upsell-truffles',
    name: 'Dark Ritual Truffles',
    price: 12.00,
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuD2aKVezzly00GA4v_lXedqNT24z-tG8Qm2IvmXoj_G9zqgVKguduqhLbkHkXqmTgeRWYQMdKKQIZ1ePw22E-FVApf_qB1HQFDFQ4GyifWSN24Lh1vRCpQehg2Z0V3-o1uSXLUYAw20e3z63ifNj4LM7WUP7EvinzhHbQA0shPu_VVKT06wf-q6F3XUPmC6-59vy6MyYDCka9xF8twDmEFRtUZjYpuRCdjHV07cmYgol0rX1gZVf9pwt_ZcqmxgJDRsUPuulYQK8dI',
  },
  {
    id: 'upsell-pourover-kit',
    name: 'Ritual Pour-Over Kit',
    price: 45.00,
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuAm0WGJdWIZzImATbPXJ0yDOVBi9q2f-2bnGqUXAd452RIwTZk33nGgE8SmgbLroiVBGG59sP-uMoxrQAESg-Vk_R9wXDPHmpN4s5sQ138yeYAT23Tw4T23lGJVCTEqtECLv3wDRJpVkCv1VvC64g_r4bd82al-392dAixMZvJ-o0XlcZi7wXmA-x0-dwgmsJ5QkmA-LrVOUItGFKmCL7XmM5lPo2bXx2QQ3LvtyI-jvs2EcUnbeVcd5NK1Pj_fV8DZHgZV3cN-V34',
  }
];

export const INITIAL_CART_ITEMS = [
  {
    id: 'cart-init-1',
    productId: 'prod-7', // Caramel Latte (labeled as Latte Grande in the screenshot)
    name: 'Latte Grande',
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuCIGA0qQiTZmsiJ56dJ7q1ZIb8XvG9goGNqbgvkB-plRnTH2BfojgV48fwE8lFFkDZJwqkrLmcHNdyRUb0wN-sRdg6YZ01_F09F2LiAL3HQitLwq-7xPWi6LCweEG6onfPWoYkIriFEUwNBBo8qPfYgRzyUlxwDYzydnWgGjxaQdVXnn1xJ20ut5kZ34Co-6J7tIB0SVsWZzz6E_6S787TT9yLEP3E_GU2sglCOz441yCVla3V0M09AE-UnUeJP57qxTxQCEwxQBkI',
    descriptionSnippet: 'Leche de avena, Extra shot, Caramelo',
    basePrice: 5.50,
    totalUnitPrice: 6.50,
    quantity: 1,
    size: 'Grande' as const,
    milk: 'Avena' as const,
    temp: 'Caliente' as const,
    intensity: 3,
    extras: ['Caramelo']
  },
  {
    id: 'cart-init-2',
    productId: 'wholebean-yirgacheffe',
    name: 'Ethiopian Yirgacheffe',
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuAqcnBYVYgtP6iIxtK4OnpDT0oOYHQ2W--eAWCMcMkJVAQv7aQTWbjBi7J9dpYewY3Xk5mM0uBGDsRpkKryitFcwz0_qyLBwW1zdrXttneT4wuguFI-fiD4_CJzhwCAJKZ-IMoNRuY0o1hgjbO95f-cneXOo03jpoFP3BNQw8JUpbDMxXb9Gg2mH9HPQs3UnDz8X2-p45ILeS13m8kZA1EYvYG9xqqG5dND_S7Y3CY0vptu77sPOypzn_FuJcSUTFAQqwIOBQEVakw',
    descriptionSnippet: 'Whole Bean - 250g',
    basePrice: 24.00,
    totalUnitPrice: 24.00,
    quantity: 1,
    size: 'Grande' as const,
    milk: 'N/A' as const,
    temp: 'N/A' as const,
    intensity: 2,
    extras: []
  },
  {
    id: 'cart-init-3',
    productId: 'prod-6', // Cortado
    name: 'Cortado Ritual',
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuAEeMmMpG_RKro5nEtBVCFbWSpyR-xExeWtp_wdxHLCqG1SEt0hvnthx-DxE-BJdt57b88WlVgU-TZIAX3BihF7AkGk39r6240o8TUca4Bu5tt_OzWPo-DhXrRosFB2Vk3lnzSvAvgn3g1tZAnavsWJIe5svRtvH-4-IYLZtYq57fn2KmCazMZsIffzp5pgK4UlxeuRJAm71n8METUHCmflAkD3eT9zkgUn5FeNUXDxboy8QN_jd9cycJMZ_6_A8srvsOWhaQxj3Gw',
    descriptionSnippet: 'Standard, No Sugar',
    basePrice: 5.50,
    totalUnitPrice: 5.50,
    quantity: 2,
    size: 'Chico' as const,
    milk: 'Entera' as const,
    temp: 'Caliente' as const,
    intensity: 2,
    extras: []
  }
];
