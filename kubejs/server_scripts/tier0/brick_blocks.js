ServerEvents.recipes(event => {
  event.remove({ output: 'minecraft:bricks', type: 'minecraft:crafting_shaped' });
  event.remove({ id: 'minecraft:bricks' });

  event
    .shaped(Item.of('minecraft:bricks', 2), ['BBB', 'BMB', 'BBB'], {
      B: 'minecraft:brick',
      M: 'kubejs:mortar'
    })
    .id('kubejs:bricks_from_mortar');
});
