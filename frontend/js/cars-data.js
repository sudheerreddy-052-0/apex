/* ============================================================================
   APEX MOTORS — 52 POPULAR CARS DATABASE (13 PER CATEGORY)
   Real-life photography for all 52 Supercars, Hypercars, Formula & Off-Road cars
   ============================================================================ */

window.CLASSIC_METALLIC_PAINTS = [
  { name: 'Rosso Corsa Metallic', hex: '#b81d24' },
  { name: 'Titanium Silver', hex: '#c0c7d1' },
  { name: 'Champagne Gold', hex: '#c8a962' },
  { name: 'Gunmetal Steel', hex: '#4b5563' },
  { name: 'Midnight Sapphire', hex: '#1d3b6e' },
  { name: 'British Racing Green', hex: '#1b4d3e' },
  { name: 'Obsidian Chrome', hex: '#232833' },
  { name: 'Papaya Metallic', hex: '#d96b1f' },
  { name: 'Liquid Bronze', hex: '#8b5e34' },
  { name: 'Pearl Platinum', hex: '#dde3ec' },
  { name: 'Emerald Alloy', hex: '#216859' },
  { name: 'Cobalt Carbon', hex: '#284a8a' }
];

window.INITIAL_CARS_DATA = [
  /* ===================== SUPERCARS (13) ===================== */
  {
    id: 'sc-01', brand: 'Ferrari', model: 'SF90 Stradale', year: 2020, hp: 986,
    category: 'supercar', engine: '4.0L Twin-Turbo V8 Plug-in Hybrid', topSpeed: '340 km/h',
    paintName: 'Rosso Corsa Metallic', paintHex: '#b81d24', accentHex: '#232833',
    cinematicProfile: 'wide', createdBy: 'system',
    imageUrl: 'https://upload.wikimedia.org/wikipedia/commons/thumb/1/13/Red_2019_Ferrari_SF90_Stradale_%2848264238897%29_%28cropped%29.jpg/330px-Red_2019_Ferrari_SF90_Stradale_%2848264238897%29_%28cropped%29.jpg'
  },
  {
    id: 'sc-02', brand: 'Lamborghini', model: 'Revuelto', year: 2023, hp: 1001,
    category: 'supercar', engine: '6.5L NA V12 + 3 Electric Motors', topSpeed: '350 km/h',
    paintName: 'Papaya Metallic', paintHex: '#d96b1f', accentHex: '#181c24',
    cinematicProfile: 'zoom', createdBy: 'system',
    imageUrl: 'https://cdn.caranddriving.com/f2/images/new/large/LamborghiniRevuelto1224(2).jpg'
  },
  {
    id: 'sc-03', brand: 'McLaren', model: '750S', year: 2024, hp: 740,
    category: 'supercar', engine: '4.0L Twin-Turbo V8', topSpeed: '332 km/h',
    paintName: 'Titanium Silver', paintHex: '#c0c7d1', accentHex: '#d96b1f',
    cinematicProfile: 'wide', createdBy: 'system',
    imageUrl: 'https://upload.wikimedia.org/wikipedia/commons/thumb/2/23/2018_McLaren_720S_V8_S-A_4.0.jpg/330px-2018_McLaren_720S_V8_S-A_4.0.jpg'
  },
  {
    id: 'sc-04', brand: 'Porsche', model: '911 GT3 RS', year: 2023, hp: 518,
    category: 'supercar', engine: '4.0L NA Flat-6', topSpeed: '296 km/h',
    paintName: 'Pearl Platinum', paintHex: '#dde3ec', accentHex: '#b81d24',
    cinematicProfile: 'pan', createdBy: 'system',
    imageUrl: 'https://i.ytimg.com/vi/91pZkAoKvBA/hqdefault.jpg'
  },
  {
    id: 'sc-05', brand: 'Ferrari', model: '296 GTB', year: 2023, hp: 818,
    category: 'supercar', engine: '3.0L Twin-Turbo V6 Hybrid', topSpeed: '330 km/h',
    paintName: 'Rosso Corsa Metallic', paintHex: '#a91c22', accentHex: '#c8a962',
    cinematicProfile: 'wide', createdBy: 'system',
    imageUrl: 'https://cdn.ferrari.com/cms/network/media/img/resize/60d1e35bdb90c12d412cc00d-ferrari-296-gtb-main-social_share?width=1080'
  },
  {
    id: 'sc-06', brand: 'Ferrari', model: 'F8 Tributo', year: 2020, hp: 710,
    category: 'supercar', engine: '3.9L Twin-Turbo V8', topSpeed: '340 km/h',
    paintName: 'Champagne Gold', paintHex: '#c8a962', accentHex: '#1b1f29',
    cinematicProfile: 'zoom', createdBy: 'system',
    imageUrl: 'https://i.ytimg.com/vi/y12f7NxFgkw/maxresdefault.jpg'
  },
  {
    id: 'sc-07', brand: 'Ferrari', model: '812 Competizione', year: 2022, hp: 819,
    category: 'supercar', engine: '6.5L NA V12', topSpeed: '340 km/h',
    paintName: 'Gunmetal Steel', paintHex: '#4b5563', accentHex: '#ffd624',
    cinematicProfile: 'wide', createdBy: 'system',
    imageUrl: 'https://upload.wikimedia.org/wikipedia/commons/thumb/2/28/2019_Ferrari_812_Superfast_S-A_6.5.jpg/330px-2019_Ferrari_812_Superfast_S-A_6.5.jpg'
  },
  {
    id: 'sc-08', brand: 'Ferrari', model: '12Cilindri', year: 2025, hp: 819,
    category: 'supercar', engine: '6.5L NA V12', topSpeed: '340 km/h',
    paintName: 'Liquid Bronze', paintHex: '#8b5e34', accentHex: '#1c202a',
    cinematicProfile: 'spotlight', createdBy: 'system',
    imageUrl: 'https://i.ytimg.com/vi/cnb1EcMjuo0/hqdefault.jpg'
  },
  {
    id: 'sc-09', brand: 'Lamborghini', model: 'Huracán Tecnica', year: 2023, hp: 631,
    category: 'supercar', engine: '5.2L NA V10', topSpeed: '325 km/h',
    paintName: 'Emerald Alloy', paintHex: '#216859', accentHex: '#181b22',
    cinematicProfile: 'pan', createdBy: 'system',
    imageUrl: 'https://images.carandbike.com/cms/articles/3200570/Lamborghini_Huracan_Tecnica_2022_07_18_T14_54_43_062_Z_67f7d49ac0.jpg'
  },
  {
    id: 'sc-10', brand: 'Maserati', model: 'MC20', year: 2022, hp: 621,
    category: 'supercar', engine: '3.0L Twin-Turbo V6 Nettuno', topSpeed: '325 km/h',
    paintName: 'Midnight Sapphire', paintHex: '#1d3b6e', accentHex: '#c0c7d1',
    cinematicProfile: 'wide', createdBy: 'system',
    imageUrl: 'https://upload.wikimedia.org/wikipedia/commons/thumb/b/bb/Maserati_MC20_IAA_2021_1X7A0087.jpg/330px-Maserati_MC20_IAA_2021_1X7A0087.jpg'
  },
  {
    id: 'sc-11', brand: 'Aston Martin', model: 'DBS Superleggera', year: 2021, hp: 715,
    category: 'supercar', engine: '5.2L Twin-Turbo V12', topSpeed: '340 km/h',
    paintName: 'British Racing Green', paintHex: '#1b4d3e', accentHex: '#c8a962',
    cinematicProfile: 'spotlight', createdBy: 'system',
    imageUrl: 'https://media.ed.edmunds-media.com/aston-martin/dbs-superleggera/2020/oem/2020_aston-martin_dbs-superleggera_convertible_volante_fq_oem_10_300.jpg'
  },
  {
    id: 'sc-12', brand: 'McLaren', model: 'Artura', year: 2023, hp: 671,
    category: 'supercar', engine: '3.0L Twin-Turbo V6 Hybrid', topSpeed: '330 km/h',
    paintName: 'Cobalt Carbon', paintHex: '#284a8a', accentHex: '#d4af5a',
    cinematicProfile: 'wide', createdBy: 'system',
    imageUrl: 'https://media.ed.edmunds-media.com/mclaren/artura/2025/oem/2025_mclaren_artura_coupe_base_fq_oem_1_300.jpg'
  },
  {
    id: 'sc-13', brand: 'Chevrolet', model: 'Corvette C8 ZR1', year: 2025, hp: 1064,
    category: 'supercar', engine: '5.5L Twin-Turbo V8', topSpeed: '375 km/h',
    paintName: 'Obsidian Chrome', paintHex: '#2c3342', accentHex: '#b81d24',
    cinematicProfile: 'zoom', createdBy: 'system',
    imageUrl: 'https://www.chevrolet.com/content/dam/chevrolet/na/us/english/index/Performance/2027-corvette-zr1/01-images/v3/mh/2027-zr1-masthead-01-xs.jpg?imwidth=1920'
  },

  /* ===================== HYPERCARS (13) ===================== */
  {
    id: 'hc-01', brand: 'Bugatti', model: 'Chiron Super Sport', year: 2021, hp: 1578,
    category: 'hypercar', engine: '8.0L Quad-Turbo W16', topSpeed: '440 km/h',
    paintName: 'Midnight Sapphire', paintHex: '#1a3668', accentHex: '#c0c7d1',
    cinematicProfile: 'zoom', createdBy: 'system',
    imageUrl: 'https://i.ytimg.com/vi/BZeCfJNqMjo/maxresdefault.jpg'
  },
  {
    id: 'hc-02', brand: 'Koenigsegg', model: 'Jesko', year: 2023, hp: 1600,
    category: 'hypercar', engine: '5.0L Twin-Turbo V8', topSpeed: '482 km/h',
    paintName: 'Pearl Platinum', paintHex: '#dfe5ee', accentHex: '#c8a962',
    cinematicProfile: 'wide', createdBy: 'system',
    imageUrl: 'https://upload.wikimedia.org/wikipedia/commons/thumb/9/9f/GIMS_2019%2C_Le_Grand-Saconnex_%28GIMS0833%29.jpg/330px-GIMS_2019%2C_Le_Grand-Saconnex_%28GIMS0833%29.jpg'
  },
  {
    id: 'hc-03', brand: 'Rimac', model: 'Nevera', year: 2022, hp: 1914,
    category: 'hypercar', engine: 'Quad Electric Motors (120 kWh)', topSpeed: '412 km/h',
    paintName: 'Cobalt Carbon', paintHex: '#234c8c', accentHex: '#d4af5a',
    cinematicProfile: 'pan', createdBy: 'system',
    imageUrl: 'https://upload.wikimedia.org/wikipedia/commons/thumb/2/22/Rimac_Nevera.jpg/330px-Rimac_Nevera.jpg'
  },
  {
    id: 'hc-04', brand: 'Hennessey', model: 'Venom F5', year: 2021, hp: 1817,
    category: 'hypercar', engine: '6.6L Twin-Turbo V8 Fury', topSpeed: '482 km/h',
    paintName: 'Titanium Silver', paintHex: '#b6becb', accentHex: '#b81d24',
    cinematicProfile: 'zoom', createdBy: 'system',
    imageUrl: 'https://i.ytimg.com/vi/qd0499y09I4/hqdefault.jpg'
  },
  {
    id: 'hc-05', brand: 'Lotus', model: 'Evija', year: 2023, hp: 2012,
    category: 'hypercar', engine: 'Quad Electric Motors', topSpeed: '350 km/h',
    paintName: 'British Racing Green', paintHex: '#184738', accentHex: '#d4af5a',
    cinematicProfile: 'spotlight', createdBy: 'system',
    imageUrl: 'https://upload.wikimedia.org/wikipedia/commons/thumb/e/e3/2020_Lotus_Evija.jpg/330px-2020_Lotus_Evija.jpg'
  },
  {
    id: 'hc-06', brand: 'Pininfarina', model: 'Battista', year: 2022, hp: 1900,
    category: 'hypercar', engine: 'Quad Electric Motors', topSpeed: '350 km/h',
    paintName: 'Champagne Gold', paintHex: '#c6a45b', accentHex: '#1b1f2a',
    cinematicProfile: 'wide', createdBy: 'system',
    imageUrl: 'https://upload.wikimedia.org/wikipedia/commons/thumb/5/54/2022_Pininfarina_Battista_in_Oro_Liquido_and_Nero_Torino%2C_front_right.jpg/330px-2022_Pininfarina_Battista_in_Oro_Liquido_and_Nero_Torino%2C_front_right.jpg'
  },
  {
    id: 'hc-07', brand: 'SSC', model: 'Tuatara', year: 2020, hp: 1750,
    category: 'hypercar', engine: '5.9L Twin-Turbo V8', topSpeed: '475 km/h',
    paintName: 'Obsidian Chrome', paintHex: '#252b38', accentHex: '#c0c7d1',
    cinematicProfile: 'pan', createdBy: 'system',
    imageUrl: 'https://i.ytimg.com/vi/N22JfNHiC1k/maxresdefault.jpg'
  },
  {
    id: 'hc-08', brand: 'Koenigsegg', model: 'Gemera', year: 2026, hp: 2300,
    category: 'hypercar', engine: '5.0L Twin-Turbo V8 + Dark Matter EV', topSpeed: '400 km/h',
    paintName: 'Gunmetal Steel', paintHex: '#505a6b', accentHex: '#d96b1f',
    cinematicProfile: 'wide', createdBy: 'system',
    imageUrl: 'https://upload.wikimedia.org/wikipedia/commons/thumb/9/9f/Koenigsegg_Gemera.jpg/330px-Koenigsegg_Gemera.jpg'
  },
  {
    id: 'hc-09', brand: 'Aston Martin', model: 'Valkyrie', year: 2022, hp: 1140,
    category: 'hypercar', engine: '6.5L Cosworth NA V12 Hybrid', topSpeed: '355 km/h',
    paintName: 'Emerald Alloy', paintHex: '#1f5e4e', accentHex: '#c8a962',
    cinematicProfile: 'zoom', createdBy: 'system',
    imageUrl: 'https://upload.wikimedia.org/wikipedia/commons/thumb/e/ec/Aston_Martin_Valkyrie_Verification_Prototype_001_Genf_2019_1Y7A5569.jpg/330px-Aston_Martin_Valkyrie_Verification_Prototype_001_Genf_2019_1Y7A5569.jpg'
  },
  {
    id: 'hc-10', brand: 'Mercedes-AMG', model: 'ONE', year: 2022, hp: 1049,
    category: 'hypercar', engine: '1.6L F1 Turbo V6 Hybrid', topSpeed: '352 km/h',
    paintName: 'Titanium Silver', paintHex: '#aeb7c4', accentHex: '#218c7d',
    cinematicProfile: 'spotlight', createdBy: 'system',
    imageUrl: 'https://upload.wikimedia.org/wikipedia/commons/thumb/3/3b/Mercedes-AMG_One_at_the_2022_Goodwood_Festival_of_Speed.jpg/330px-Mercedes-AMG_One_at_the_2022_Goodwood_Festival_of_Speed.jpg'
  },
  {
    id: 'hc-11', brand: 'Gordon Murray', model: 'T.50', year: 2022, hp: 654,
    category: 'hypercar', engine: '3.9L Cosworth NA V12', topSpeed: '354 km/h',
    paintName: 'Liquid Bronze', paintHex: '#8d6238', accentHex: '#1d222e',
    cinematicProfile: 'wide', createdBy: 'system',
    imageUrl: 'https://i.ytimg.com/vi/HfzCzOtN5Mg/maxresdefault.jpg'
  },
  {
    id: 'hc-12', brand: 'Lamborghini', model: 'Sián FKP 37', year: 2020, hp: 808,
    category: 'hypercar', engine: '6.5L NA V12 Supercapacitor Hybrid', topSpeed: '350 km/h',
    paintName: 'Champagne Gold', paintHex: '#bfa158', accentHex: '#1f4d3b',
    cinematicProfile: 'pan', createdBy: 'system',
    imageUrl: 'https://i.ytimg.com/vi/-mBRpxSOerY/maxresdefault.jpg'
  },
  {
    id: 'hc-13', brand: 'McLaren', model: 'Speedtail', year: 2020, hp: 1035,
    category: 'hypercar', engine: '4.0L Twin-Turbo V8 Hybrid', topSpeed: '403 km/h',
    paintName: 'Pearl Platinum', paintHex: '#cfd7e3', accentHex: '#4b5563',
    cinematicProfile: 'spotlight', createdBy: 'system',
    imageUrl: 'https://i.ytimg.com/vi/h1HFv9xXuOo/hqdefault.jpg'
  },

  /* ===================== FORMULA CARS (13) ===================== */
  {
    id: 'f1-01', brand: 'Red Bull Racing', model: 'RB19', year: 2023, hp: 1000,
    category: 'formula', engine: '1.6L Honda RBPT V6 Turbo Hybrid', topSpeed: '355 km/h',
    paintName: 'Midnight Sapphire', paintHex: '#192a56', accentHex: '#c82333',
    cinematicProfile: 'pan', createdBy: 'system',
    imageUrl: 'https://upload.wikimedia.org/wikipedia/commons/thumb/7/79/FIA_F1_Austria_2023_Nr._1_%281%29.jpg/330px-FIA_F1_Austria_2023_Nr._1_%281%29.jpg'
  },
  {
    id: 'f1-02', brand: 'Mercedes-AMG', model: 'F1 W11 EQ Performance', year: 2020, hp: 1050,
    category: 'formula', engine: '1.6L Mercedes M11 V6 Hybrid', topSpeed: '360 km/h',
    paintName: 'Obsidian Chrome', paintHex: '#1c212b', accentHex: '#1fa191',
    cinematicProfile: 'zoom', createdBy: 'system',
    imageUrl: 'https://upload.wikimedia.org/wikipedia/commons/thumb/3/31/Lewis_Hamilton_2020_Tuscan_Grand_Prix_-_race_day_%28cropped%29.jpg/330px-Lewis_Hamilton_2020_Tuscan_Grand_Prix_-_race_day_%28cropped%29.jpg'
  },
  {
    id: 'f1-03', brand: 'Scuderia Ferrari', model: 'F2004', year: 2004, hp: 920,
    category: 'formula', engine: '3.0L Ferrari Tipo 053 NA V10', topSpeed: '369 km/h',
    paintName: 'Rosso Corsa Metallic', paintHex: '#c41e25', accentHex: '#e2e6ed',
    cinematicProfile: 'wide', createdBy: 'system',
    imageUrl: 'https://upload.wikimedia.org/wikipedia/commons/thumb/d/d3/Michael_Schumacher_Ferrari_2004.jpg/330px-Michael_Schumacher_Ferrari_2004.jpg'
  },
  {
    id: 'f1-04', brand: 'McLaren', model: 'MP4/4', year: 1988, hp: 685,
    category: 'formula', engine: '1.5L Honda RA168E V6 Turbo', topSpeed: '333 km/h',
    paintName: 'Pearl Platinum', paintHex: '#e0e4eb', accentHex: '#d42c24',
    cinematicProfile: 'spotlight', createdBy: 'system',
    imageUrl: 'https://upload.wikimedia.org/wikipedia/commons/thumb/c/c5/McLaren_MP4-4_front-right_Honda_Collection_Hall.jpg/250px-McLaren_MP4-4_front-right_Honda_Collection_Hall.jpg'
  },
  {
    id: 'f1-05', brand: 'Williams', model: 'FW14B', year: 1992, hp: 760,
    category: 'formula', engine: '3.5L Renault RS4 NA V10', topSpeed: '340 km/h',
    paintName: 'Cobalt Carbon', paintHex: '#1f498f', accentHex: '#d4af37',
    cinematicProfile: 'wide', createdBy: 'system',
    imageUrl: 'https://upload.wikimedia.org/wikipedia/commons/thumb/3/33/Williams_FW14B.jpg/330px-Williams_FW14B.jpg'
  },
  {
    id: 'f1-06', brand: 'Mercedes-AMG', model: 'F1 W07 Hybrid', year: 2016, hp: 950,
    category: 'formula', engine: '1.6L Mercedes PU106C Hybrid', topSpeed: '355 km/h',
    paintName: 'Titanium Silver', paintHex: '#b8c0cc', accentHex: '#1da191',
    cinematicProfile: 'zoom', createdBy: 'system',
    imageUrl: 'https://www.topgear.com/sites/default/files/images/news-article/2016/02/1de4998b9fdc0f01d5373d3bbab4591c/lhmercf1enginenoisefeb2016.jpg'
  },
  {
    id: 'f1-07', brand: 'Red Bull Racing', model: 'RB7', year: 2011, hp: 750,
    category: 'formula', engine: '2.4L Renault RS27 NA V8', topSpeed: '335 km/h',
    paintName: 'Midnight Sapphire', paintHex: '#1f3263', accentHex: '#d4af37',
    cinematicProfile: 'pan', createdBy: 'system',
    imageUrl: 'https://img.redbull.com/images/c_fill,g_auto,w_1200,h_600/f_auto,q_auto/redbullcom/2013/07/02/1331599269319_2/top-gear-festival-2013-the-rb7-hits-durban'
  },
  {
    id: 'f1-08', brand: 'Team Lotus', model: 'Lotus 79', year: 1978, hp: 485,
    category: 'formula', engine: '3.0L Ford-Cosworth DFV V8', topSpeed: '310 km/h',
    paintName: 'Obsidian Chrome', paintHex: '#1b1f27', accentHex: '#d4af5a',
    cinematicProfile: 'spotlight', createdBy: 'system',
    imageUrl: 'https://upload.wikimedia.org/wikipedia/commons/thumb/e/e0/Ronnie_Peterson_-_Lotus_79_at_Druids_at_the_1978_British_Grand_Prix_%2850050520537%29.jpg/250px-Ronnie_Peterson_-_Lotus_79_at_Druids_at_the_1978_British_Grand_Prix_%2850050520537%29.jpg'
  },
  {
    id: 'f1-09', brand: 'Scuderia Ferrari', model: 'F2002', year: 2002, hp: 835,
    category: 'formula', engine: '3.0L Ferrari Tipo 051 NA V10', topSpeed: '360 km/h',
    paintName: 'Rosso Corsa Metallic', paintHex: '#b31b22', accentHex: '#dce2ec',
    cinematicProfile: 'wide', createdBy: 'system',
    imageUrl: 'https://upload.wikimedia.org/wikipedia/commons/thumb/6/67/Ferrari_F2002_front-right_Museo_Ferrari.jpg/330px-Ferrari_F2002_front-right_Museo_Ferrari.jpg'
  },
  {
    id: 'f1-10', brand: 'Renault F1', model: 'R25', year: 2005, hp: 900,
    category: 'formula', engine: '3.0L Renault RS25 NA V10', topSpeed: '355 km/h',
    paintName: 'Cobalt Carbon', paintHex: '#3c78b8', accentHex: '#d9b53b',
    cinematicProfile: 'pan', createdBy: 'system',
    imageUrl: 'https://upload.wikimedia.org/wikipedia/commons/thumb/b/be/Alonso_%28Renault%29_qualifying_at_USGP_2005.jpg/330px-Alonso_%28Renault%29_qualifying_at_USGP_2005.jpg'
  },
  {
    id: 'f1-11', brand: 'Brawn GP', model: 'BGP 001', year: 2009, hp: 750,
    category: 'formula', engine: '2.4L Mercedes FO 108W V8', topSpeed: '338 km/h',
    paintName: 'Pearl Platinum', paintHex: '#e4e8ef', accentHex: '#b8cc29',
    cinematicProfile: 'wide', createdBy: 'system',
    imageUrl: 'https://upload.wikimedia.org/wikipedia/commons/thumb/9/9b/D%C3%A9part.jpg/330px-D%C3%A9part.jpg'
  },
  {
    id: 'f1-12', brand: 'Mercedes-AMG', model: 'F1 W05 Hybrid', year: 2014, hp: 850,
    category: 'formula', engine: '1.6L Mercedes PU106A Hybrid', topSpeed: '348 km/h',
    paintName: 'Titanium Silver', paintHex: '#aeb7c4', accentHex: '#189c8b',
    cinematicProfile: 'spotlight', createdBy: 'system',
    imageUrl: 'https://primotipo.com/wp-content/uploads/2022/05/img_1495.jpg?w=1024'
  },
  {
    id: 'f1-13', brand: 'McLaren', model: 'MCL39', year: 2025, hp: 1000,
    category: 'formula', engine: '1.6L Mercedes V6 Turbo Hybrid', topSpeed: '356 km/h',
    paintName: 'Papaya Metallic', paintHex: '#d96b1f', accentHex: '#1f2530',
    cinematicProfile: 'zoom', createdBy: 'system',
    imageUrl: 'https://i.ytimg.com/vi/V2JrYj1lxVY/hqdefault.jpg'
  },

  /* ===================== OFF-ROAD CARS (13) ===================== */
  {
    id: 'or-01', brand: 'Ford', model: 'F-150 Raptor R', year: 2026, hp: 720,
    category: 'offroad', engine: '5.2L Supercharged V8', topSpeed: '185 km/h',
    paintName: 'Gunmetal Steel', paintHex: '#4b5563', accentHex: '#d96b1f',
    cinematicProfile: 'zoom', createdBy: 'system',
    imageUrl: 'https://backyardautohaus.com/images/posts/ford-f150-raptor-r/thumb.jpg'
  },
  {
    id: 'or-02', brand: 'Mercedes-AMG', model: 'G 63', year: 2024, hp: 577,
    category: 'offroad', engine: '4.0L Twin-Turbo V8', topSpeed: '220 km/h',
    paintName: 'Obsidian Chrome', paintHex: '#232834', accentHex: '#c8a962',
    cinematicProfile: 'wide', createdBy: 'system',
    imageUrl: 'https://i.ytimg.com/vi/mksaQejU10Y/hqdefault.jpg'
  },
  {
    id: 'or-03', brand: 'Jeep', model: 'Wrangler Rubicon 392', year: 2024, hp: 470,
    category: 'offroad', engine: '6.4L HEMI V8', topSpeed: '180 km/h',
    paintName: 'British Racing Green', paintHex: '#214d3d', accentHex: '#c8a962',
    cinematicProfile: 'spotlight', createdBy: 'system',
    imageUrl: 'https://www.jeep.com/content/dam/cross-regional/global/jeep/2024/wrangler/gallery/desktop/MY24-Wrangler-Gallery-Exterior-1-Desktop.jpg.img.1440.jpg'
  },
  {
    id: 'or-04', brand: 'Ford', model: 'Bronco Raptor', year: 2024, hp: 418,
    category: 'offroad', engine: '3.0L Twin-Turbo EcoBoost V6', topSpeed: '183 km/h',
    paintName: 'Papaya Metallic', paintHex: '#c95e1a', accentHex: '#232833',
    cinematicProfile: 'pan', createdBy: 'system',
    imageUrl: 'https://i.ytimg.com/vi/eEIxdMQ2vSc/hqdefault.jpg'
  },
  {
    id: 'or-05', brand: 'Land Rover', model: 'Defender 110 V8', year: 2024, hp: 518,
    category: 'offroad', engine: '5.0L Supercharged V8', topSpeed: '240 km/h',
    paintName: 'Titanium Silver', paintHex: '#b2bac7', accentHex: '#1f2530',
    cinematicProfile: 'wide', createdBy: 'system',
    imageUrl: 'https://media.ed.edmunds-media.com/land-rover/defender/2025/oem/2025_land-rover_defender_4dr-suv_110-p635-octa-edition-one_life1_oem_1_300.jpg'
  },
  {
    id: 'or-06', brand: 'GMC', model: 'Hummer EV Edition 1', year: 2022, hp: 1000,
    category: 'offroad', engine: 'Tri-Motor Ultium Electric', topSpeed: '171 km/h',
    paintName: 'Pearl Platinum', paintHex: '#d7dde7', accentHex: '#2c3442',
    cinematicProfile: 'zoom', createdBy: 'system',
    imageUrl: 'https://upload.wikimedia.org/wikipedia/commons/thumb/c/c4/2024_GMC_Hummer_EV3X_SUV%2C_front_left%2C_10-29-2023.jpg/330px-2024_GMC_Hummer_EV3X_SUV%2C_front_left%2C_10-29-2023.jpg'
  },
  {
    id: 'or-07', brand: 'Ford', model: 'F-150 Raptor', year: 2026, hp: 450,
    category: 'offroad', engine: '3.5L High-Output EcoBoost V6', topSpeed: '180 km/h',
    paintName: 'Midnight Sapphire', paintHex: '#223e6e', accentHex: '#4b5563',
    cinematicProfile: 'wide', createdBy: 'system',
    imageUrl: 'https://i.ytimg.com/vi/ZwsBEucejZ0/maxresdefault.jpg'
  },
  {
    id: 'or-08', brand: 'Porsche', model: 'Cayenne Turbo Electric', year: 2026, hp: 1139,
    category: 'offroad', engine: 'Dual-Motor All-Wheel Electric', topSpeed: '280 km/h',
    paintName: 'Champagne Gold', paintHex: '#bfa15b', accentHex: '#1d222e',
    cinematicProfile: 'pan', createdBy: 'system',
    imageUrl: 'https://cdn.caranddriving.com/f2/images/new/big/porschecayenneturboehybridgtpackage0625.jpg'
  },
  {
    id: 'or-09', brand: 'Yangwang', model: 'U8', year: 2023, hp: 1180,
    category: 'offroad', engine: 'Quad-Motor EREV Off-Roader', topSpeed: '200 km/h',
    paintName: 'Emerald Alloy', paintHex: '#215f52', accentHex: '#c8a962',
    cinematicProfile: 'spotlight', createdBy: 'system',
    imageUrl: 'https://images.carandbike.com/cms/articles/2025/1/3215750/BYD_Yangwang_U8_09c13ecc8e.jpg'
  },
  {
    id: 'or-10', brand: 'Lotus', model: 'Eletre R', year: 2025, hp: 905,
    category: 'offroad', engine: 'Dual-Motor AWD Electric', topSpeed: '265 km/h',
    paintName: 'Liquid Bronze', paintHex: '#8d6237', accentHex: '#1b1f29',
    cinematicProfile: 'wide', createdBy: 'system',
    imageUrl: 'https://upload.wikimedia.org/wikipedia/commons/thumb/3/39/Lotus_Eletre_Automesse_Ludwigsburg_2025_DSC_2658.jpg/330px-Lotus_Eletre_Automesse_Ludwigsburg_2025_DSC_2658.jpg'
  },
  {
    id: 'or-11', brand: 'Mercedes-AMG', model: 'G 63 4x4²', year: 2024, hp: 585,
    category: 'offroad', engine: '4.0L Twin-Turbo V8 Portal Axles', topSpeed: '210 km/h',
    paintName: 'Cobalt Carbon', paintHex: '#284a8a', accentHex: '#c0c7d1',
    cinematicProfile: 'zoom', createdBy: 'system',
    imageUrl: 'https://i.ytimg.com/vi/LyGawA1QI-4/maxresdefault.jpg'
  },
  {
    id: 'or-12', brand: 'Jeep', model: 'Wrangler Rubicon 2.0T', year: 2025, hp: 270,
    category: 'offroad', engine: '2.0L Turbocharged Inline-4', topSpeed: '177 km/h',
    paintName: 'Rosso Corsa Metallic', paintHex: '#a3242b', accentHex: '#232833',
    cinematicProfile: 'wide', createdBy: 'system',
    imageUrl: 'https://www.jeep.com/content/dam/fca-brands/na/jeep/en_us/jeep-101/wrangler-vs-bronco/desktop/jeep-101-batch-5-article-1-hero-main-desktop.jpg'
  },
  {
    id: 'or-13', brand: 'Land Rover', model: 'Defender OCTA', year: 2025, hp: 626,
    category: 'offroad', engine: '4.4L Twin-Turbo Mild-Hybrid V8', topSpeed: '250 km/h',
    paintName: 'Liquid Bronze', paintHex: '#7d5b3b', accentHex: '#191d26',
    cinematicProfile: 'spotlight', createdBy: 'system',
    imageUrl: 'https://images.carandbike.com/cms/articles/2025/7/3205535/Land_Rover_Defender_Octa_Web_50_5d38560237.jpg'
  }
];
