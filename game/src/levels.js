// The six atlas pages: metadata plus every registered difference.
// A difference is a fair click target (centre + radius in the 640x460 scene
// space) and a label the game reveals in the results recap.
import { paintHarborAtDusk, paintCornerCafe } from './scenes-harbor-cafe.js';
import { paintBotanicalGarden, paintOrbitalStation } from './scenes-garden-station.js';
import { paintLanternNightMarket, paintPinewoodCabin } from './scenes-market-cabin.js';

const diff = (id, x, y, r, label) => ({ id, x, y, r, label });

export const LEVELS = [
  {
    id: 'harbor', name: 'Harbor at Dusk', place: 'Page 1 · the pier', seconds: 180,
    blurb: 'Fishing boats, a lighthouse and one very suspicious cloud.',
    paint: paintHarborAtDusk,
    differences: [
      diff('harbor-cloud', 478, 104, 54, 'A cloud swallows the sun'),
      diff('harbor-flag', 118, 66, 38, 'The lighthouse flag is gone'),
      diff('harbor-bird', 356, 96, 36, 'One gull fewer'),
      diff('harbor-window', 229, 262, 36, 'A cottage window went dark'),
      diff('harbor-sail', 425, 270, 54, 'The big sail changed colour'),
      diff('harbor-sign', 196, 356, 50, 'Pier 9 became Pier 6'),
      diff('harbor-barrel', 51, 388, 40, 'The barrel turned violet'),
      diff('harbor-buoy', 548, 388, 44, 'The buoy turned teal'),
    ],
  },
  {
    id: 'cafe', name: 'The Corner Café', place: 'Page 2 · bake daily', seconds: 180,
    blurb: 'Warm lamps, a chalk menu and a cat who saw everything.',
    paint: paintCornerCafe,
    differences: [
      diff('cafe-lamp', 320, 72, 44, 'The middle lamp went out'),
      diff('cafe-clock', 566, 96, 46, 'The clock jumped ahead'),
      diff('cafe-menu', 338, 128, 40, 'Soup now costs 9'),
      diff('cafe-jar', 482, 148, 38, 'A shelf jar turned blue'),
      diff('cafe-poster', 290, 230, 48, 'The poster sun became a moon'),
      diff('cafe-cup', 389, 306, 40, 'A coffee cup vanished'),
      diff('cafe-cake', 496, 288, 48, 'The top cherry is missing'),
      diff('cafe-stool', 128, 392, 46, "The cat's stool turned blue"),
    ],
  },
  {
    id: 'garden', name: 'Botanical Garden', place: 'Page 3 · glasshouse row', seconds: 210,
    blurb: 'Fountains, frogs and flowers that rearrange themselves.',
    paint: paintBotanicalGarden,
    differences: [
      diff('garden-butterfly', 468, 118, 44, 'The butterfly changed wings'),
      diff('garden-birdhouse', 92, 140, 46, 'The birdhouse turned blue'),
      diff('garden-fountain', 277, 262, 42, 'A fountain arc dried up'),
      diff('garden-sign', 196, 330, 50, 'Roses became tulips'),
      diff('garden-frog', 452, 378, 40, 'The frog hopped away'),
      diff('garden-bench', 563, 363, 44, 'The bench cushion turned violet'),
      diff('garden-sunflower', 592, 238, 46, 'A sunflower lost its head'),
      diff('garden-stone', 300, 400, 40, 'A stepping stone sank'),
      diff('garden-flower', 118, 388, 44, 'The big bloom turned blue'),
    ],
  },
  {
    id: 'station', name: 'Orbital Station Kestrel', place: 'Page 4 · deck 7', seconds: 210,
    blurb: 'A ringed planet, a floating wrench and one helpful robot.',
    paint: paintOrbitalStation,
    differences: [
      diff('station-beacon', 104, 84, 40, 'The beacon turned teal'),
      diff('station-wrench', 146, 128, 42, 'The floating wrench drifted off'),
      diff('station-ring', 408, 126, 66, 'The planet lost its ring'),
      diff('station-star', 262, 196, 38, 'A bright star blinked out'),
      diff('station-astronaut', 262, 240, 50, 'The astronaut floated away'),
      diff('station-chart', 137, 237, 54, 'The chart turned amber'),
      diff('station-gauge', 112, 330, 40, 'The gauge needle swung'),
      diff('station-tomato', 291, 342, 38, 'A space tomato turned gold'),
      diff('station-robot', 430, 310, 44, "The robot's eyes turned red"),
      diff('station-sign', 556, 386, 48, 'Airlock 3 became Airlock 8'),
    ],
  },
  {
    id: 'market', name: 'Lantern Night Market', place: 'Page 5 · bao row', seconds: 240,
    blurb: 'String lights, skewers and steam over the bao stall.',
    paint: paintLanternNightMarket,
    differences: [
      diff('market-moon', 76, 66, 44, 'The crescent became a full moon'),
      diff('market-bulb', 320, 93, 36, 'One string bulb went dark'),
      diff('market-lantern', 150, 118, 46, 'A lantern turned teal'),
      diff('market-balloon', 584, 102, 46, 'The blue balloon escaped'),
      diff('market-cat', 96, 288, 44, 'The crate cat slipped away'),
      diff('market-sign', 345, 258, 50, 'Bao now costs 8'),
      diff('market-steam', 254, 266, 40, 'The steam stopped rising'),
      diff('market-skewer', 404, 318, 40, 'A skewer was eaten'),
      diff('market-umbrella', 540, 250, 60, 'The umbrella turned blue'),
      diff('market-bottle', 533, 290, 40, 'A bottle turned gold'),
    ],
  },
  {
    id: 'cabin', name: 'Pinewood Winter Cabin', place: 'Page 6 · first snow', seconds: 240,
    blurb: 'Icicles, an owl, and a snowman with fashion opinions.',
    paint: paintPinewoodCabin,
    differences: [
      diff('cabin-star', 196, 62, 36, 'The brightest star faded'),
      diff('cabin-smoke', 456, 44, 44, 'A smoke puff drifted off'),
      diff('cabin-owl', 118, 178, 42, 'The owl left its branch'),
      diff('cabin-icicle', 319, 250, 38, 'An icicle fell'),
      diff('cabin-window', 252, 297, 44, 'A cabin window went dark'),
      diff('cabin-wreath', 323, 322, 42, 'The wreath bow turned blue'),
      diff('cabin-scarf', 122, 354, 42, "The snowman's scarf turned teal"),
      diff('cabin-ornament', 562, 286, 38, 'A tree ornament turned teal'),
      diff('cabin-sled', 392, 412, 54, 'The sled turned violet'),
      diff('cabin-sign', 238, 408, 50, 'Pine 4 became Pine 9'),
    ],
  },
];

export const DIFFICULTIES = {
  relaxed: { label: 'Relaxed', timeScale: 1.5, hints: 5, penalty: 3 },
  standard: { label: 'Standard', timeScale: 1, hints: 3, penalty: 5 },
  expert: { label: 'Expert', timeScale: 0.72, hints: 2, penalty: 8 },
};
