const GENERATED = [
  {
    id: 'brick_mould',
    source: 'productivemetalworks:item/ingot_cast',
    shadow: [52, 34, 16],
    mid: [136, 100, 56],
    highlight: [200, 162, 100]
  },
  {
    id: 'unfired_brick',
    source: 'minecraft:item/brick',
    shadow: [104, 84, 76],
    mid: [160, 126, 110],
    highlight: [204, 172, 150]
  },
  {
    id: 'unfired_nether_brick',
    source: 'minecraft:item/nether_brick',
    shadow: [66, 40, 46],
    mid: [112, 70, 74],
    highlight: [150, 100, 100]
  },
  {
    id: 'unfired_fire_clay_brick',
    source: 'modern_industrialization:item/fire_clay_brick',
    shadow: [116, 108, 94],
    mid: [166, 156, 136],
    highlight: [204, 195, 175]
  },
  {
    id: 'unfired_fire_brick',
    source: 'productivemetalworks:item/fire_brick',
    shadow: [124, 114, 88],
    mid: [174, 162, 118],
    highlight: [212, 200, 150]
  },
  {
    id: 'unfired_stone_brick',
    source: 'minecraft:item/brick',
    shadow: [88, 88, 84],
    mid: [136, 136, 130],
    highlight: [176, 176, 168]
  },
  {
    id: 'stone_brick',
    source: 'minecraft:item/brick',
    shadow: [94, 94, 94],
    mid: [134, 134, 134],
    highlight: [172, 172, 172]
  },
  {
    id: 'quicklime',
    source: 'minecraft:item/redstone',
    shadow: [150, 142, 118],
    mid: [205, 198, 172],
    highlight: [238, 233, 212]
  },
  {
    id: 'slaked_lime',
    source: 'minecraft:item/redstone',
    shadow: [196, 192, 178],
    mid: [228, 224, 212],
    highlight: [250, 248, 240]
  },
  {
    id: 'mortar',
    source: 'minecraft:item/clay_ball',
    shadow: [96, 94, 90],
    mid: [140, 138, 132],
    highlight: [182, 180, 172]
  },
  {
    id: 'salted_beef_strips',
    source: 'pamhc2foodcore:item/beefjerkyitem',
    shadow: [110, 30, 32],
    mid: [170, 58, 56],
    highlight: [214, 110, 104]
  },
  {
    id: 'salted_chicken_strips',
    source: 'pamhc2foodcore:item/chickenjerkyitem',
    shadow: [168, 112, 98],
    mid: [222, 166, 148],
    highlight: [246, 210, 192]
  },
  {
    id: 'salted_fish_strips',
    source: 'pamhc2foodcore:item/fishjerkyitem',
    shadow: [176, 96, 72],
    mid: [226, 150, 120],
    highlight: [246, 204, 182]
  },
  {
    id: 'salted_mutton_strips',
    source: 'pamhc2foodcore:item/muttonjerkyitem',
    shadow: [118, 34, 40],
    mid: [176, 66, 68],
    highlight: [220, 120, 118]
  },
  {
    id: 'salted_pork_strips',
    source: 'pamhc2foodcore:item/porkjerkyitem',
    shadow: [150, 70, 74],
    mid: [206, 118, 118],
    highlight: [240, 170, 165]
  },
  {
    id: 'salted_rabbit_strips',
    source: 'pamhc2foodcore:item/rabbitjerkyitem',
    shadow: [130, 58, 56],
    mid: [190, 104, 96],
    highlight: [230, 156, 146]
  },
  {
    id: 'wood_ash',
    source: 'minecraft:item/sugar',
    base: [176, 160, 138]
  },
  {
    id: 'glass_dust',
    source: 'minecraft:item/sugar',
    base: [191, 230, 238]
  },
  {
    id: 'glass_tiny_dust',
    source: 'modern_industrialization:item/iron_tiny_dust',
    base: [191, 230, 238]
  },
  {
    id: 'glass_small_dust',
    source: 'ftbmaterials:item/iron_small_dust',
    base: [191, 230, 238]
  },
  {
    id: 'limestone_dust',
    source: 'minecraft:item/sugar',
    base: [217, 211, 189]
  },
  {
    id: 'limestone_tiny_dust',
    source: 'modern_industrialization:item/iron_tiny_dust',
    base: [217, 211, 189]
  },
  {
    id: 'silica_dust',
    source: 'minecraft:item/sugar',
    base: [232, 228, 218]
  },
  {
    id: 'silica_tiny_dust',
    source: 'modern_industrialization:item/iron_tiny_dust',
    base: [232, 228, 218]
  },
  {
    id: 'wrought_iron_ingot',
    source: 'minecraft:item/iron_ingot',
    base: [196, 172, 108]
  },
  {
    id: 'wrought_iron_dust',
    source: 'modern_industrialization:item/iron_dust',
    base: [196, 172, 108]
  },
  {
    id: 'wrought_iron_tiny_dust',
    source: 'modern_industrialization:item/iron_tiny_dust',
    base: [196, 172, 108]
  }
];

function entryPalette(entry) {
  return entry.base ? paletteFromBase(entry.base) : [entry.shadow, entry.mid, entry.highlight];
}

ClientEvents.generateAssets('after_mods', event => {
  GENERATED.forEach(entry => {
    event.texture(
      `kubejs:item/generated/${entry.id}`,
      recolorTexture(event, entry.source, entryPalette(entry))
    );
  });
});
