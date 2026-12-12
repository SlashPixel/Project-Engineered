ServerEvents.recipes(() => {
  crafting.shaped('horsepowered:crafting/grindstone', {
    pattern: ['SKS', 'SBS', 'LLL'],
    key: { S: 'minecraft:stone', K: 'minecraft:stick', L: '#minecraft:logs', B: 'modern_industrialization:iron_bolt' },
    out: 'horsepowered:grindstone',
    category: 'misc'
  });
});
