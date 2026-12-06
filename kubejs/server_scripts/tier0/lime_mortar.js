ServerEvents.recipes(() => {
  cooking.smelting('smelting/quicklime', {
    in: 'create:limestone',
    out: 'kubejs:quicklime',
    xp: 0.1,
    time: 200,
    category: 'misc'
  });

  crafting.shapeless('slaked_lime', {
    ingredients: ['kubejs:quicklime', 'minecraft:water_bucket'],
    out: ['kubejs:slaked_lime', 2],
    category: 'misc'
  });

  crafting.shapeless('mortar', {
    ingredients: ['kubejs:slaked_lime', '#c:sands', '#c:sands', '#c:sands'],
    out: ['kubejs:mortar', 2],
    category: 'misc'
  });

  mi.mixer('mixer/slaked_lime', {
    eu: 2,
    duration: 100,
    items: [['kubejs:quicklime', 1]],
    fluids: [['minecraft:water', 1000]],
    out: [['kubejs:slaked_lime', 2]]
  });

  mi.mixer('mixer/mortar', {
    eu: 2,
    duration: 100,
    items: [
      ['kubejs:slaked_lime', 1],
      ['#c:sands', 3]
    ],
    fluids: [['minecraft:water', 250]],
    fluidOut: [['kubejs:liquid_mortar', 1000]]
  });

  mi.mixer('mixer/liquid_mortar_from_quicklime', {
    eu: 2,
    duration: 150,
    items: [
      ['kubejs:quicklime', 1],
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
    items: [['kubejs:stone_brick', 4]],
    fluids: [['kubejs:liquid_mortar', 250]],
    out: [['minecraft:stone_bricks', 2]]
  });

  crafting.shaped('minecraft:stone_bricks', {
    pattern: ['BBB', 'BMB', 'BBB'],
    key: { B: 'kubejs:stone_brick', M: 'kubejs:mortar' },
    out: ['minecraft:stone_bricks', 2],
    category: 'building'
  });
});
