ServerEvents.tags('item', event => {
  event.add('c:small_dusts', 'kubejs:glass_small_dust');
  event.add('c:small_dusts/glass', 'kubejs:glass_small_dust');
});

ServerEvents.recipes(() => {
  const small = 'kubejs:glass_small_dust';
  const dust = 'modern_industrialization:glass_dust';

  crafting.shaped('glass_small_dust_to_dust', { pattern: ['xx', 'xx'], key: { x: '#c:small_dusts/glass' }, out: dust });
  crafting.shapeless('glass_small_dust_from_dust', { ingredients: [dust], out: [small, 4] });

  mi.packer('packer/glass_small_dust', {
    eu: 2,
    duration: 100,
    items: [['#c:small_dusts/glass', 4]],
    out: [[dust, 1]]
  });
  mi.unpacker('unpacker/glass_small_dust', { eu: 2, duration: 100, items: [['#c:dusts/glass', 1]], out: [[small, 4]] });
});
