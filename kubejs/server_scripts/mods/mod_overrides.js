ServerEvents.recipes(() => {
  crafting.shaped('minecraft:enchanting_table', {
    pattern: [' B ', 'D#D', '###'],
    key: { B: 'minecraft:enchanted_book', D: '#c:gems/diamond', '#': 'minecraft:obsidian' },
    out: 'minecraft:enchanting_table',
    category: 'misc'
  });

  crafting.shaped('pneumaticcraft:universal_sensor', {
    pattern: [' S ', 'PRP', 'PCP'],
    key: {
      C: 'pneumaticcraft:pressure_tube',
      P: '#pneumaticcraft:plastic_sheets',
      R: 'minecraft:repeater',
      S: 'minecraft:ender_eye'
    },
    out: 'pneumaticcraft:universal_sensor',
    category: 'misc'
  });

  crafting.shaped('minecraft:bucket', {
    pattern: ['P P', ' P '],
    key: { P: '#c:plates/iron' },
    out: 'minecraft:bucket',
    category: 'misc'
  });

  crafting.shaped('minecraft:hopper', {
    pattern: ['PGP', 'PCP', ' P '],
    key: { P: '#c:plates/iron', G: '#c:gears/iron', C: 'minecraft:chest' },
    out: 'minecraft:hopper',
    category: 'misc'
  });

  crafting.shaped('minecraft:campfire', {
    pattern: [' S ', 'SLS', 'LLL'],
    key: { S: 'minecraft:stick', L: '#minecraft:logs' },
    out: 'minecraft:campfire',
    category: 'misc'
  });

  crafting.shaped('modern_industrialization:electric_age/machine/lv_steam_turbine_asbl', {
    pattern: ['pCp', 'rHr', 'mcm'],
    key: {
      C: 'immersiveengineering:component_electronic_adv',
      m: 'modern_industrialization:motor',
      H: 'modern_industrialization:basic_machine_hull',
      p: '#modern_industrialization:fluid_pipes',
      r: 'modern_industrialization:tin_rotor',
      c: 'modern_industrialization:tin_cable'
    },
    out: 'modern_industrialization:lv_steam_turbine',
    category: 'misc'
  });
  mi.assembler('modern_industrialization:assembler_generated/electric_age/machine/lv_steam_turbine', {
    eu: 8,
    duration: 200,
    items: [
      ['immersiveengineering:component_electronic_adv', 1],
      ['modern_industrialization:motor', 2],
      ['modern_industrialization:basic_machine_hull', 1],
      ['#modern_industrialization:fluid_pipes', 2],
      ['modern_industrialization:tin_rotor', 2],
      ['modern_industrialization:tin_cable', 1]
    ],
    out: [['modern_industrialization:lv_steam_turbine', 1]]
  });
});
