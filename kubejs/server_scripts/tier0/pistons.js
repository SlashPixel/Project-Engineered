ServerEvents.recipes(event => {
  event.remove({ id: 'terralith:piston_alt' });

  const piston = (id, gear, count) =>
    crafting.shaped(id, {
      category: 'redstone',
      pattern: ['TTT', '#X#', '#R#'],
      key: {
        T: '#minecraft:planks',
        '#': '#minecraft:stone_crafting_materials',
        X: gear,
        R: 'minecraft:redstone'
      },
      out: ['minecraft:piston', count]
    });

  piston('minecraft:piston', '#c:gears/iron', 1);
  piston('kubejs:piston_from_steel_gear', '#c:gears/steel', 2);
});
