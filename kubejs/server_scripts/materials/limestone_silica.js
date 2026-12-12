ServerEvents.recipes(() => {
  hp.grinding('grinding/limestone_to_dust', {
    in: 'create:limestone',
    out: 'modern_industrialization:limestone_dust',
    time: 16
  });

  hp.grinding('grinding/sand_to_silica_dust', {
    in: 'minecraft:sand',
    out: 'modern_industrialization:silica_dust',
    time: 16
  });

  mi.forge_hammer('forge_hammer/limestone_to_dust', {
    damage: 20,
    in: 'create:limestone',
    out: 'modern_industrialization:limestone_dust'
  });

  mi.forge_hammer('forge_hammer/sand_to_silica_dust_with_tool', {
    damage: 20,
    in: 'minecraft:sand',
    out: 'modern_industrialization:silica_dust'
  });

  mi.macerator('macerator/limestone_to_dust', {
    eu: 2,
    duration: 200,
    items: [['create:limestone', 1]],
    out: [['modern_industrialization:limestone_dust', 2]]
  });

  mi.macerator('macerator/sand_to_silica_dust', {
    eu: 2,
    duration: 200,
    items: [['minecraft:sand', 1]],
    out: [['modern_industrialization:silica_dust', 2]]
  });
});
