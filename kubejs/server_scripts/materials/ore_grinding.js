const GRINDSTONE_METALS = ['iron', 'copper', 'tin', 'gold'];

ServerEvents.recipes(event => {
  event.remove({ type: 'horsepowered:grinding', input: '#c:raw_materials' });
  [
    'raw_gold_to_nuggets',
    'raw_iron_to_nuggets',
    'raw_copper_to_ingots',
    'quartz_block_to_quartz',
    'blaze_rod_to_powder',
    'netherrack_to_nether_brick',
    'sugar_cane_to_sugar'
  ].forEach(name => event.remove({ id: 'horsepowered:grinding/' + name }));

  GRINDSTONE_METALS.forEach(metal => {
    const raw = `#c:raw_materials/${metal}`;
    const nugget = AlmostUnified.getTagTargetItem(`c:nuggets/${metal}`);
    if (Ingredient.of(raw).isEmpty() || nugget.isEmpty()) return;
    hp.grinding(`grinding/nuggets/${metal}`, {
      in: raw,
      out: [nugget.id, 9],
      time: 16
    });
  });
});
