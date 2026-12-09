ServerEvents.recipes(() => {
  crafting.shaped('furnace_core', {
    pattern: ['###', '# #', '###'],
    key: { '#': '#minecraft:stone_crafting_materials' },
    out: 'kubejs:furnace_core'
  });

  crafting.shaped('smoker_core', {
    pattern: [' L ', 'LFL', ' L '],
    key: { L: '#minecraft:logs', F: 'kubejs:furnace_core' },
    out: 'kubejs:smoker_core'
  });

  crafting.shaped('blast_furnace_core', {
    pattern: ['III', 'IFI', 'SSS'],
    key: { I: 'minecraft:iron_ingot', F: 'kubejs:furnace_core', S: 'minecraft:smooth_stone' },
    out: 'kubejs:blast_furnace_core'
  });
});
