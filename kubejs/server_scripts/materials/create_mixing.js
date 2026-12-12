ServerEvents.recipes(() => {
  mi.mixer('mixer/lumisene', {
    eu: 2,
    duration: 100,
    items: [['minecraft:glow_berries', 2]],
    fluidOut: [['supplementaries:lumisene', 250]],
    conditions: [{ type: 'neoforge:mod_loaded', modid: 'supplementaries' }]
  });

  ['peat', 'silt'].forEach(kind => {
    mi.mixer(`mixer/${kind}_mud`, {
      eu: 2,
      duration: 100,
      items: [[`regions_unexplored:${kind}_dirt`, 1]],
      fluids: [['minecraft:water', 250]],
      out: [[`regions_unexplored:${kind}_mud`, 1]],
      conditions: [{ type: 'neoforge:mod_loaded', modid: 'regions_unexplored' }]
    });
  });

  mi.mixer('mixer/honeyed_apple', {
    eu: 2,
    duration: 100,
    items: [['minecraft:apple', 1]],
    fluids: [['create:honey', 250]],
    out: [['create:honeyed_apple', 1]]
  });

  mi.mixer('mixer/sweet_roll', {
    eu: 2,
    duration: 100,
    items: [['minecraft:bread', 1]],
    fluids: [['minecraft:milk', 250]],
    out: [['create:sweet_roll', 1]]
  });

  mi.mixer('mixer/builders_tea', {
    eu: 2,
    duration: 100,
    items: [
      ['minecraft:glass_bottle', 1],
      ['#minecraft:leaves', 1]
    ],
    fluids: [
      ['minecraft:water', 250],
      ['minecraft:milk', 250]
    ],
    out: [['create:builders_tea', 1]]
  });

  mi.mixer('mixer/blaze_cake', {
    eu: 2,
    duration: 100,
    items: [['create:blaze_cake_base', 1]],
    fluids: [['minecraft:lava', 250]],
    out: [['create:blaze_cake', 1]]
  });

  ['peat', 'silt'].forEach(kind => {
    mi.mixer(`mixer/${kind}_grass_block`, {
      eu: 2,
      duration: 100,
      items: [[`regions_unexplored:${kind}_dirt`, 1]],
      fluids: [['minecraft:water', 500]],
      out: [[`regions_unexplored:${kind}_grass_block`, 1]],
      conditions: [{ type: 'neoforge:mod_loaded', modid: 'regions_unexplored' }]
    });
  });
});
