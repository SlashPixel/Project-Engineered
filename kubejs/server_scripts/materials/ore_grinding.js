const GRINDSTONE_METALS = ['iron', 'copper', 'tin'];

ServerEvents.recipes(event => {
  event.remove({ type: 'horsepowered:grinding', input: '#c:raw_materials' });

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
