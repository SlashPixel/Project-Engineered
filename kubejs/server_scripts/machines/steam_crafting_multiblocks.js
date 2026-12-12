ServerEvents.recipes(() => {
  crafting.shaped('steam_alloy_smelter', {
    pattern: ['CBC', 'BKB', 'CBC'],
    key: {
      C: 'modern_industrialization:bronze_curved_plate',
      B: 'modern_industrialization:bronze_plated_bricks',
      K: 'minecraft:blast_furnace'
    },
    out: 'modern_industrialization:steam_alloy_smelter',
    category: 'misc'
  });

  crafting.shaped('steam_squeezer', {
    pattern: ['CBC', 'BKB', 'CBC'],
    key: {
      C: 'modern_industrialization:bronze_curved_plate',
      B: 'modern_industrialization:bronze_plated_bricks',
      K: 'minecraft:piston'
    },
    out: 'modern_industrialization:steam_squeezer',
    category: 'misc'
  });
});
