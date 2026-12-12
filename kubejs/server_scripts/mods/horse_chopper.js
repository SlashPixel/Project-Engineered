ServerEvents.recipes(() => {
  crafting.shaped('horsepowered:crafting/chopper', {
    pattern: ['KBK', 'LLL', 'LLL'],
    key: { K: 'minecraft:stick', B: '#c:storage_blocks/iron', L: '#minecraft:logs' },
    out: 'horsepowered:chopper',
    category: 'misc'
  });
});
