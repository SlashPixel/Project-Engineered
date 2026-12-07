ServerEvents.recipes(event => {
  const shaped = (id, pattern, key, result) => {
    event.remove({ id: id });
    event
      .custom({
        type: 'minecraft:crafting_shaped',
        pattern: pattern,
        key: ingredientMap(key),
        result: { id: result }
      })
      .id(id);
  };

  shaped(
    'immersive_aircraft:boiler',
    ['CCC', 'CBC', 'CFC'],
    { C: 'minecraft:copper_ingot', B: 'modern_industrialization:bronze_boiler', F: 'kubejs:furnace_core' },
    'immersive_aircraft:boiler'
  );

  shaped(
    'immersive_aircraft:steel_boiler',
    ['CCC', 'CBC', 'CFC'],
    { C: '#c:ingots/steel', B: 'immersive_aircraft:boiler', F: 'kubejs:blast_furnace_core' },
    'immersive_aircraft:steel_boiler'
  );

  shaped(
    'immersive_aircraft:hull',
    ['LLL', 'PPP', 'LLL'],
    { L: '#minecraft:logs', P: '#c:plates/iron' },
    'immersive_aircraft:hull'
  );

  shaped(
    'immersive_aircraft:sail',
    ['CCS', 'CCS', 'CCS'],
    { C: 'immersiveengineering:hemp_fabric', S: 'minecraft:string' },
    'immersive_aircraft:sail'
  );

  shaped(
    'immersive_aircraft:engine',
    [' C ', 'PFP', 'CIC'],
    {
      C: 'modern_industrialization:steel_large_plate',
      F: 'kubejs:blast_furnace_core',
      I: 'immersive_aircraft:boiler',
      P: 'minecraft:piston'
    },
    'immersive_aircraft:engine'
  );

  shaped(
    'immersive_aircraft:propeller',
    ['PP ', ' R ', ' PP'],
    { P: '#c:plates/iron', R: '#c:rods/iron' },
    'immersive_aircraft:propeller'
  );

  shaped(
    'immersive_aircraft:enhanced_propeller',
    ['CC ', ' P ', ' CC'],
    { C: '#c:plates/copper', P: 'immersive_aircraft:propeller' },
    'immersive_aircraft:enhanced_propeller'
  );

  shaped(
    'immersive_aircraft:industrial_gears',
    ['RCC', 'IRC', 'IIR'],
    { C: '#c:gears/copper', R: '#c:rods/steel', I: '#c:gears/iron' },
    'immersive_aircraft:industrial_gears'
  );

  shaped(
    'immersive_aircraft:telescope',
    ['T', 'C'],
    { T: 'minecraft:spyglass', C: 'modern_industrialization:copper_curved_plate' },
    'immersive_aircraft:telescope'
  );

  shaped(
    'immersive_aircraft:bomb_bay',
    ['PTP', 'P P'],
    { P: '#c:plates/steel', T: 'minecraft:tnt' },
    'immersive_aircraft:bomb_bay'
  );

  shaped(
    'immersive_aircraft:eco_engine',
    ['CNC', 'NEN', 'RRR'],
    {
      C: 'minecraft:diamond',
      N: '#c:plates/gold',
      R: 'minecraft:brick',
      E: 'immersive_aircraft:engine'
    },
    'immersive_aircraft:eco_engine'
  );

  shaped(
    'immersive_aircraft:nether_engine',
    ['CNC', 'BEB', 'RRR'],
    {
      C: 'minecraft:magma_cream',
      N: '#c:plates/netherite',
      B: 'minecraft:blaze_rod',
      R: 'minecraft:nether_brick',
      E: 'immersive_aircraft:engine'
    },
    'immersive_aircraft:nether_engine'
  );

  shaped(
    'immersive_aircraft:sturdy_pipes',
    [' C ', 'PFP', ' C '],
    { C: 'minecraft:copper_ingot', P: '#c:plates/iron', F: 'modern_industrialization:fluid_pipe' },
    'immersive_aircraft:sturdy_pipes'
  );

  shaped(
    'immersive_aircraft:hull_reinforcement',
    ['PPP', 'HHH', 'PPP'],
    { P: '#c:plates/iron', H: 'immersive_aircraft:hull' },
    'immersive_aircraft:hull_reinforcement'
  );

  shaped(
    'immersive_aircraft:improved_landing_gear',
    [' II', 'RRI', 'RR '],
    { I: 'minecraft:iron_ingot', R: 'modern_industrialization:rubber_sheet' },
    'immersive_aircraft:improved_landing_gear'
  );

  shaped(
    'immersive_aircraft:airship',
    ['SSS', 'SSS', 'HHE'],
    { S: 'immersive_aircraft:sail', H: 'immersive_aircraft:hull_reinforcement', E: 'immersive_aircraft:engine' },
    'immersive_aircraft:airship'
  );

  shaped(
    'immersive_aircraft:cargo_airship',
    ['CAC', 'CHC'],
    { C: 'minecraft:chest', A: 'immersive_aircraft:airship', H: 'immersive_aircraft:hull_reinforcement' },
    'immersive_aircraft:cargo_airship'
  );

  shaped(
    'immersive_aircraft:warship',
    ['SHS', 'EAE', 'HGH'],
    {
      S: 'immersive_aircraft:sail',
      H: 'immersive_aircraft:hull_reinforcement',
      E: 'immersive_aircraft:engine',
      G: 'immersive_aircraft:industrial_gears',
      A: 'immersive_aircraft:cargo_airship'
    },
    'immersive_aircraft:warship'
  );

  shaped(
    'immersive_aircraft:biplane',
    [' H ', 'HEP', ' H '],
    { H: 'immersive_aircraft:hull_reinforcement', E: 'immersive_aircraft:engine', P: 'immersive_aircraft:propeller' },
    'immersive_aircraft:biplane'
  );

  shaped(
    'immersive_aircraft:bamboo_hopper',
    ['PHP', 'BEB', 'BBB'],
    {
      B: 'minecraft:bamboo_block',
      H: 'immersive_aircraft:hull_reinforcement',
      E: 'immersive_aircraft:engine',
      P: 'immersive_aircraft:biplane'
    },
    'immersive_aircraft:bamboo_hopper'
  );
});
