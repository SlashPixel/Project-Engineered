ServerEvents.recipes(event => {
  event.remove({ id: 'pamhc2foodcore:sugar_x2_beet' });
  event.remove({ id: 'pamhc2crops:sugar_x2_agave' });
  event.remove({ id: 'modern_industrialization:vanilla_recipes/macerator/sugar' });

  mi.macerator('macerator/sugar_cane_to_sugar', {
    eu: 2,
    duration: 100,
    items: [['minecraft:sugar_cane', 1]],
    out: [['minecraft:sugar', 2]]
  });

  mi.macerator('macerator/agave_to_sugar', {
    eu: 2,
    duration: 100,
    items: [['#c:crops/agave', 1]],
    out: [['minecraft:sugar', 2]]
  });

  hp.grinding('grinding/agave_to_sugar', {
    in: '#c:crops/agave',
    out: ['minecraft:sugar', 2],
    time: 8
  });
});
