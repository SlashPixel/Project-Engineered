const GLASS_DUST = 'modern_industrialization:glass_dust';
const MIX = [
  'modern_industrialization:silica_dust',
  'modern_industrialization:wood_ash_dust',
  'modern_industrialization:limestone_dust'
];

ServerEvents.recipes(event => {
  ['minecraft:smelting', 'minecraft:blasting'].forEach(type => event.remove({ output: 'minecraft:glass', type }));

  event.remove({ id: 'productivemetalworks:melting/sand' });

  crafting.shapeless('glass_dust', { ingredients: MIX, out: [GLASS_DUST, 2] });

  mi.mixer('mixer/glass_dust', {
    eu: 2,
    duration: 100,
    items: MIX.map(item => [item, 1]),
    out: [[GLASS_DUST, 3]]
  });

  addRecipe('melting/glass_dust', {
    type: 'productivemetalworks:item_melting',
    ingredient: { item: GLASS_DUST },
    maximum_temperature: 0,
    minimum_temperature: 1400,
    result: [{ amount: 1000, id: 'productivemetalworks:molten_glass' }]
  });
});
