ServerEvents.recipes(() => {
  crafting.shaped('medium_steam_boiler', {
    pattern: ['CBC', 'BKB', 'CBC'],
    key: {
      C: 'modern_industrialization:bronze_curved_plate',
      B: 'modern_industrialization:bronze_plated_bricks',
      K: 'modern_industrialization:bronze_boiler'
    },
    out: 'modern_industrialization:medium_steam_boiler',
    category: 'misc'
  });
});
