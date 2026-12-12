const GENERATED = [
  {
    id: 'brick_mould',
    source: 'productivemetalworks:item/ingot_cast',
    shadow: [52, 34, 16],
    mid: [136, 100, 56],
    highlight: [200, 162, 100]
  },
  {
    id: 'biomass_meal',
    source: 'minecraft:item/bone_meal',
    shadow: [52, 46, 24],
    mid: [112, 104, 54],
    highlight: [164, 160, 92]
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
    id: 'raw_rubber_dust',
    source: 'minecraft:item/gunpowder',
    shadow: [96, 76, 44],
    mid: [156, 130, 80],
    highlight: [204, 180, 122]
  },
  {
    id: 'rubber',
    source: 'industrialforegoing:item/rubber',
    shadow: [12, 12, 14],
    mid: [32, 32, 36],
    highlight: [68, 68, 74]
  }
];

ClientEvents.generateAssets('after_mods', event => {
  GENERATED.forEach(entry => {
    event.texture(
      `kubejs:item/generated/${entry.id}`,
      recolorTexture(event, entry.source, [entry.shadow, entry.mid, entry.highlight])
    );
  });
});
