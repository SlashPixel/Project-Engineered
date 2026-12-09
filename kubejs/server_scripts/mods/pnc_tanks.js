ServerEvents.recipes(event => {
  crafting.shaped('pneumaticcraft:liquid_hopper', {
    pattern: ['T', 'H'],
    key: { T: 'modern_industrialization:steel_tank', H: 'minecraft:hopper' },
    out: 'pneumaticcraft:liquid_hopper'
  });

  event.replaceInput(
    { input: 'pneumaticcraft:small_tank', not: { id: 'pneumaticcraft:liquid_hopper' } },
    'pneumaticcraft:small_tank',
    'enderio:fluid_tank'
  );
});
