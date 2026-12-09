ServerEvents.tags('item', event => {
  event.add('projectengineered:boiler_fuels/solid_single', 'immersiveengineering:coal_coke');
  event.add('projectengineered:boiler_fuels/solid_multiblock', [
    'minecraft:coal',
    'minecraft:coal_block',
    'minecraft:charcoal',
    'modern_industrialization:lignite_coal',
    'mekanism:block_charcoal',
    'justdirethings:charcoal',
    'immersiveengineering:coal_coke',
    'immersiveengineering:coke',
    'immersivepetroleum:petcoke',
    'immersivepetroleum:petcoke_block',
    'oritech:biomass',
    'oritech:biomass_block',
    'oritech:solid_biofuel'
  ]);
});
