ServerEvents.recipes(() => {
  crafting.shaped('immersive_aircraft:boiler', {
    pattern: ['CCC', 'CBC', 'CFC'],
    key: { C: 'minecraft:copper_ingot', B: 'modern_industrialization:bronze_boiler', F: 'kubejs:furnace_core' },
    out: 'immersive_aircraft:boiler'
  });

  crafting.shaped('immersive_aircraft:steel_boiler', {
    pattern: ['CCC', 'CBC', 'CFC'],
    key: { C: '#c:ingots/steel', B: 'immersive_aircraft:boiler', F: 'kubejs:blast_furnace_core' },
    out: 'immersive_aircraft:steel_boiler'
  });

  crafting.shaped('immersive_aircraft:hull', {
    pattern: ['LLL', 'PPP', 'LLL'],
    key: { L: '#minecraft:logs', P: '#c:plates/iron' },
    out: 'immersive_aircraft:hull'
  });

  crafting.shaped('immersive_aircraft:sail', {
    pattern: ['CCS', 'CCS', 'CCS'],
    key: { C: 'immersiveengineering:hemp_fabric', S: 'minecraft:string' },
    out: 'immersive_aircraft:sail'
  });

  crafting.shaped('immersive_aircraft:engine', {
    pattern: [' C ', 'PFP', 'CIC'],
    key: {
      C: 'modern_industrialization:steel_large_plate',
      F: 'kubejs:blast_furnace_core',
      I: 'immersive_aircraft:boiler',
      P: 'minecraft:piston'
    },
    out: 'immersive_aircraft:engine'
  });

  crafting.shaped('immersive_aircraft:propeller', {
    pattern: ['PP ', ' R ', ' PP'],
    key: { P: '#c:plates/iron', R: '#c:rods/iron' },
    out: 'immersive_aircraft:propeller'
  });

  crafting.shaped('immersive_aircraft:enhanced_propeller', {
    pattern: ['CC ', ' P ', ' CC'],
    key: { C: '#c:plates/copper', P: 'immersive_aircraft:propeller' },
    out: 'immersive_aircraft:enhanced_propeller'
  });

  crafting.shaped('immersive_aircraft:industrial_gears', {
    pattern: ['RCC', 'IRC', 'IIR'],
    key: { C: '#c:gears/copper', R: '#c:rods/steel', I: '#c:gears/iron' },
    out: 'immersive_aircraft:industrial_gears'
  });

  crafting.shaped('immersive_aircraft:telescope', {
    pattern: ['T', 'C'],
    key: { T: 'minecraft:spyglass', C: 'modern_industrialization:copper_curved_plate' },
    out: 'immersive_aircraft:telescope'
  });

  crafting.shaped('immersive_aircraft:bomb_bay', {
    pattern: ['PTP', 'P P'],
    key: { P: '#c:plates/steel', T: 'minecraft:tnt' },
    out: 'immersive_aircraft:bomb_bay'
  });

  crafting.shaped('immersive_aircraft:eco_engine', {
    pattern: ['CNC', 'NEN', 'RRR'],
    key: {
      C: 'minecraft:diamond',
      N: '#c:plates/gold',
      R: 'minecraft:brick',
      E: 'immersive_aircraft:engine'
    },
    out: 'immersive_aircraft:eco_engine'
  });

  crafting.shaped('immersive_aircraft:nether_engine', {
    pattern: ['CNC', 'BEB', 'RRR'],
    key: {
      C: 'minecraft:magma_cream',
      N: '#c:plates/netherite',
      B: 'minecraft:blaze_rod',
      R: 'minecraft:nether_brick',
      E: 'immersive_aircraft:engine'
    },
    out: 'immersive_aircraft:nether_engine'
  });

  crafting.shaped('immersive_aircraft:sturdy_pipes', {
    pattern: [' C ', 'PFP', ' C '],
    key: { C: 'minecraft:copper_ingot', P: '#c:plates/iron', F: 'modern_industrialization:fluid_pipe' },
    out: 'immersive_aircraft:sturdy_pipes'
  });

  crafting.shaped('immersive_aircraft:hull_reinforcement', {
    pattern: ['PPP', 'HHH', 'PPP'],
    key: { P: '#c:plates/iron', H: 'immersive_aircraft:hull' },
    out: 'immersive_aircraft:hull_reinforcement'
  });

  crafting.shaped('immersive_aircraft:improved_landing_gear', {
    pattern: [' II', 'RRI', 'RR '],
    key: { I: 'minecraft:iron_ingot', R: 'modern_industrialization:rubber_sheet' },
    out: 'immersive_aircraft:improved_landing_gear'
  });

  crafting.shaped('immersive_aircraft:airship', {
    pattern: ['SSS', 'SSS', 'HHE'],
    key: { S: 'immersive_aircraft:sail', H: 'immersive_aircraft:hull_reinforcement', E: 'immersive_aircraft:engine' },
    out: 'immersive_aircraft:airship'
  });

  crafting.shaped('immersive_aircraft:cargo_airship', {
    pattern: ['CAC', 'CHC'],
    key: { C: 'minecraft:chest', A: 'immersive_aircraft:airship', H: 'immersive_aircraft:hull_reinforcement' },
    out: 'immersive_aircraft:cargo_airship'
  });

  crafting.shaped('immersive_aircraft:warship', {
    pattern: ['SHS', 'EAE', 'HGH'],
    key: {
      S: 'immersive_aircraft:sail',
      H: 'immersive_aircraft:hull_reinforcement',
      E: 'immersive_aircraft:engine',
      G: 'immersive_aircraft:industrial_gears',
      A: 'immersive_aircraft:cargo_airship'
    },
    out: 'immersive_aircraft:warship'
  });

  crafting.shaped('immersive_aircraft:biplane', {
    pattern: [' H ', 'HEP', ' H '],
    key: {
      H: 'immersive_aircraft:hull_reinforcement',
      E: 'immersive_aircraft:engine',
      P: 'immersive_aircraft:propeller'
    },
    out: 'immersive_aircraft:biplane'
  });

  crafting.shaped('immersive_aircraft:bamboo_hopper', {
    pattern: ['PHP', 'BEB', 'BBB'],
    key: {
      B: 'minecraft:bamboo_block',
      H: 'immersive_aircraft:hull_reinforcement',
      E: 'immersive_aircraft:engine',
      P: 'immersive_aircraft:biplane'
    },
    out: 'immersive_aircraft:bamboo_hopper'
  });
});
