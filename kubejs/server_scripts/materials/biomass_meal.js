ServerEvents.recipes(() => {
  mi.compressor('compressor/biomass_block', {
    eu: 2,
    duration: 200,
    items: [['oritech:biomass', 9]],
    out: [['oritech:biomass_block', 1]]
  });

  mi.macerator('macerator/biomass_block_to_meal', {
    eu: 2,
    duration: 150,
    items: [['oritech:biomass_block', 1]],
    out: [['modern_industrialization:biomass_crushed_dust', 3]]
  });

  mi.mixer('mixer/solid_biofuel', {
    eu: 2,
    duration: 150,
    items: [['modern_industrialization:biomass_crushed_dust', 3]],
    fluids: [['minecraft:water', 100]],
    out: [['oritech:solid_biofuel', 1]]
  });
});
