ServerEvents.recipes(() => {
  crafting.shaped('horsepowered:crafting/wooden_hopper', {
    pattern: ['P P', 'PCP', ' P '],
    key: { P: '#minecraft:planks', C: 'minecraft:chest' },
    out: 'horsepowered:wooden_hopper',
    category: 'redstone'
  });
});
