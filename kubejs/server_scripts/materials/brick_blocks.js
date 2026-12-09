ServerEvents.recipes(event => {
  event.remove({ output: 'minecraft:bricks', type: 'minecraft:crafting_shaped' });
  event.remove({ id: 'minecraft:bricks' });

  crafting.shaped('bricks_from_mortar', {
    pattern: ['BBB', 'BMB', 'BBB'],
    key: { B: 'minecraft:brick', M: 'kubejs:mortar' },
    out: ['minecraft:bricks', 2]
  });
});
