ServerEvents.recipes(() => {
  crafting.shaped('horsepowered:crafting/grindstone', {
    pattern: ['SKS', 'SSS', 'LLL'],
    key: { S: 'minecraft:stone', K: 'minecraft:stick', L: '#minecraft:logs' },
    out: 'horsepowered:grindstone',
    category: 'misc'
  });
});
