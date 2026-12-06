ServerEvents.recipes(() => {
  crafting.shaped('unfired_clay_kiln', {
    pattern: ['CCC', 'C C', 'CCC'],
    key: { C: 'minecraft:clay_ball' },
    out: 'kubejs:unfired_clay_kiln'
  });

  cooking.campfire_cooking('campfire_clay_kiln', {
    in: 'kubejs:unfired_clay_kiln',
    out: {
      id: 'custommachinery:custom_machine_item',
      count: 1,
      components: { 'custommachinery:machine': 'custommachinery:clay_kiln' }
    },
    xp: 0.3,
    time: 600,
    category: 'misc'
  });

  cooking.campfire_cooking('campfire_ceramic_bucket', {
    in: 'ceramicbucket:unfired_clay_bucket',
    out: 'ceramicbucket:ceramic_bucket',
    xp: 0.3,
    time: 600,
    category: 'misc'
  });

  mi.mixer('mixer/crucible_clay', {
    eu: 2,
    duration: 100,
    items: [
      ['modern_industrialization:fire_clay_dust', 4],
      ['#c:sands', 4]
    ],
    fluids: [['minecraft:water', 1000]],
    out: [['productivemetalworks:fire_clay', 4]]
  });

  crafting.shapeless('crucible_clay', {
    ingredients: [
      'minecraft:water_bucket',
      'modern_industrialization:fire_clay_dust',
      'modern_industrialization:fire_clay_dust',
      'modern_industrialization:fire_clay_dust',
      'modern_industrialization:fire_clay_dust',
      '#c:sands',
      '#c:sands',
      '#c:sands',
      '#c:sands'
    ],
    out: ['productivemetalworks:fire_clay', 4],
    category: 'misc'
  });

  crafting.shapeless('modern_industrialization:materials/fire_clay_dust', {
    ingredients: [
      'minecraft:water_bucket',
      'minecraft:clay_ball',
      'minecraft:clay_ball',
      'minecraft:clay_ball',
      'minecraft:clay_ball',
      'modern_industrialization:brick_dust',
      'modern_industrialization:brick_dust',
      'modern_industrialization:brick_dust',
      'modern_industrialization:brick_dust'
    ],
    out: ['modern_industrialization:fire_clay_dust', 6],
    category: 'misc'
  });

  mi.mixer('modern_industrialization:materials/mixer/fire_clay_dust', {
    eu: 2,
    duration: 100,
    items: [
      ['modern_industrialization:brick_dust', 4],
      ['minecraft:clay_ball', 4]
    ],
    fluids: [['minecraft:water', 500]],
    out: [['modern_industrialization:fire_clay_dust', 6]]
  });

  crafting.shaped('kubejs:fire_clay_bricks_from_mortar', {
    pattern: ['BBB', 'BMB', 'BBB'],
    key: { B: 'modern_industrialization:fire_clay_brick', M: 'kubejs:mortar' },
    out: ['modern_industrialization:fire_clay_bricks', 2],
    category: 'misc'
  });

  crafting.shaped('productivemetalworks:crafting/black_fire_bricks', {
    pattern: ['BBB', 'BMB', 'BBB'],
    key: { B: 'productivemetalworks:fire_brick', M: 'kubejs:mortar' },
    out: ['productivemetalworks:black_fire_bricks', 4],
    category: 'building'
  });

  [
    { name: 'bricks', brick: 'minecraft:brick', block: 'minecraft:bricks', count: 2 },
    {
      name: 'fire_clay_bricks',
      brick: 'modern_industrialization:fire_clay_brick',
      block: 'modern_industrialization:fire_clay_bricks',
      count: 2
    },
    {
      name: 'black_fire_bricks',
      brick: 'productivemetalworks:fire_brick',
      block: 'productivemetalworks:black_fire_bricks',
      count: 4
    }
  ].forEach(entry => {
    mi.assembler(`assembler/${entry.name}`, {
      eu: 8,
      duration: 200,
      items: [[entry.brick, 4]],
      fluids: [['kubejs:liquid_mortar', 250]],
      out: [[entry.block, entry.count]]
    });
  });
});
