ServerEvents.recipes(() => {
  cooking.smelting('smelting/quicklime', {
    in: 'create:limestone',
    out: 'modern_industrialization:quicklime_dust',
    xp: 0.1,
    time: 200,
    category: 'misc'
  });

  crafting.shapeless('slaked_lime', {
    ingredients: ['modern_industrialization:quicklime_dust', WATER_BUCKET],
    out: ['modern_industrialization:slaked_lime_dust', 2],
    category: 'misc'
  });

  crafting.shapeless('mortar', {
    ingredients: ['modern_industrialization:slaked_lime_dust', '#c:sands', '#c:sands', '#c:sands'],
    out: ['kubejs:mortar', 2],
    category: 'misc'
  });

  mi.mixer('mixer/slaked_lime', {
    eu: 2,
    duration: 100,
    items: [['modern_industrialization:quicklime_dust', 1]],
    fluids: [['minecraft:water', 1000]],
    out: [['modern_industrialization:slaked_lime_dust', 2]]
  });

  mi.mixer('mixer/mortar', {
    eu: 2,
    duration: 100,
    items: [
      ['modern_industrialization:slaked_lime_dust', 1],
      ['#c:sands', 3]
    ],
    fluids: [['minecraft:water', 250]],
    fluidOut: [['kubejs:liquid_mortar', 1000]]
  });

  mi.mixer('mixer/liquid_mortar_from_quicklime', {
    eu: 2,
    duration: 150,
    items: [
      ['modern_industrialization:quicklime_dust', 1],
      ['#c:sands', 3]
    ],
    fluids: [['minecraft:water', 1000]],
    fluidOut: [['kubejs:liquid_mortar', 2000]]
  });

  nc.fluidExtractor('nc/fluid_extractor/liquid_mortar', {
    items: [['kubejs:mortar', 1]],
    fluidOut: [['kubejs:liquid_mortar', 250]],
    power: 0.5,
    time: 0.5
  });

  nc.ingotFormer('nc/ingot_former/mortar', {
    fluids: [['kubejs:liquid_mortar', 250]],
    out: [['kubejs:mortar', 1]],
    power: 0.5,
    time: 0.5
  });

  mi.assembler('assembler/stone_bricks', {
    eu: 8,
    duration: 200,
    items: [['modern_industrialization:stone_brick_ingot', 4]],
    fluids: [['kubejs:liquid_mortar', 250]],
    out: [['minecraft:stone_bricks', 2]]
  });

  crafting.shaped('minecraft:stone_bricks', {
    pattern: ['BBB', 'BMB', 'BBB'],
    key: { B: 'modern_industrialization:stone_brick_ingot', M: 'kubejs:mortar' },
    out: ['minecraft:stone_bricks', 2],
    category: 'building'
  });
});
