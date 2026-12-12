ServerEvents.recipes(() => {
  crafting.shaped('iron_forging_hammer_from_blocks', {
    pattern: ['BBB', ' S ', ' S '],
    key: { B: '#c:storage_blocks/iron', S: 'minecraft:stick' },
    out: 'modern_industrialization:iron_hammer',
    category: 'misc'
  });
});
