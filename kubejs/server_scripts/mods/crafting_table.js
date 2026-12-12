ServerEvents.recipes(() => {
  crafting.shaped('minecraft:crafting_table', {
    pattern: ['PP', 'LL'],
    key: { P: '#minecraft:planks', L: '#minecraft:logs' },
    out: 'minecraft:crafting_table',
    category: 'misc'
  });
});
