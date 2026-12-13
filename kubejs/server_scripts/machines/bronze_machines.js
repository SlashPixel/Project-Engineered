const BRONZE_MACHINE_CASING = 'modern_industrialization:bronze_machine_casing';
const FIRE_CLAY_BRICKS = 'modern_industrialization:fire_clay_bricks';
const BRONZE_PLATED_BRICKS = 'modern_industrialization:bronze_plated_bricks';
const BRONZE_CURVED_PLATE = 'modern_industrialization:bronze_curved_plate';

ServerEvents.recipes(() => {
  crafting.shaped('bronze_macerator', {
    pattern: ['dGd', 'GCG', 'ppp'],
    key: {
      d: 'minecraft:diamond',
      G: '#c:gears/copper',
      C: BRONZE_MACHINE_CASING,
      p: '#modern_industrialization:fluid_pipes'
    },
    out: 'modern_industrialization:bronze_macerator',
    category: 'misc'
  });
  mi.assembler('assembler/bronze_macerator', {
    eu: 8,
    duration: 200,
    items: [
      ['minecraft:diamond', 2],
      ['#c:gears/copper', 3],
      [BRONZE_MACHINE_CASING, 1],
      ['#modern_industrialization:fluid_pipes', 3]
    ],
    out: [['modern_industrialization:bronze_macerator', 1]]
  });

  crafting.shaped('bronze_furnace', {
    pattern: ['###', '#F#', 'BBB'],
    key: { '#': '#c:plates/bronze', F: 'kubejs:furnace_core', B: FIRE_CLAY_BRICKS },
    out: 'kubejs:bronze_furnace',
    category: 'misc'
  });
  mi.assembler('assembler/bronze_furnace', {
    eu: 8,
    duration: 200,
    items: [
      ['#c:plates/bronze', 5],
      ['kubejs:furnace_core', 1],
      [FIRE_CLAY_BRICKS, 3]
    ],
    out: [['kubejs:bronze_furnace', 1]]
  });

  crafting.shaped('extended_industrialization:machines/large_steam_macerator/craft', {
    pattern: ['CBC', 'FMF', 'CBC'],
    key: {
      B: BRONZE_PLATED_BRICKS,
      C: BRONZE_CURVED_PLATE,
      F: 'modern_industrialization:bronze_macerator',
      M: BRONZE_MACHINE_CASING
    },
    out: 'extended_industrialization:large_steam_macerator',
    category: 'misc'
  });
  mi.assembler('extended_industrialization:machines/large_steam_macerator/assembler', {
    eu: 8,
    duration: 200,
    items: [
      [BRONZE_PLATED_BRICKS, 2],
      [BRONZE_CURVED_PLATE, 4],
      ['modern_industrialization:bronze_macerator', 2],
      [BRONZE_MACHINE_CASING, 1]
    ],
    out: [['extended_industrialization:large_steam_macerator', 1]]
  });

  crafting.shaped('extended_industrialization:machines/large_steam_furnace/craft', {
    pattern: ['CBC', 'FMF', 'RRR'],
    key: {
      B: BRONZE_PLATED_BRICKS,
      C: BRONZE_CURVED_PLATE,
      F: 'kubejs:bronze_furnace',
      M: BRONZE_MACHINE_CASING,
      R: FIRE_CLAY_BRICKS
    },
    out: 'extended_industrialization:large_steam_furnace',
    category: 'misc'
  });
  mi.assembler('extended_industrialization:machines/large_steam_furnace/assembler', {
    eu: 8,
    duration: 200,
    items: [
      [BRONZE_PLATED_BRICKS, 1],
      [FIRE_CLAY_BRICKS, 3],
      [BRONZE_CURVED_PLATE, 2],
      ['kubejs:bronze_furnace', 2],
      [BRONZE_MACHINE_CASING, 1]
    ],
    out: [['extended_industrialization:large_steam_furnace', 1]]
  });
});
