ServerEvents.recipes(() => {
  crafting.shaped('large_solar_boiler', {
    pattern: ['CSC', 'SKS', 'CSC'],
    key: {
      C: 'modern_industrialization:bronze_curved_plate',
      S: 'extended_industrialization:bronze_solar_boiler',
      K: 'modern_industrialization:medium_steam_boiler'
    },
    out: 'modern_industrialization:large_solar_boiler',
    category: 'misc'
  });
});
