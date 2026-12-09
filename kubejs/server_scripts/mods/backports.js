ServerEvents.recipes(event => {
  crafting.shaped('backport/saddle', {
    pattern: [' L ', 'L#L'],
    key: { L: 'minecraft:leather', '#': 'minecraft:iron_ingot' },
    out: 'minecraft:saddle'
  });

  event.remove({ id: 'minecraft:lead' });
  crafting.shaped('backport/lead', {
    pattern: ['SS ', 'SS ', '  S'],
    key: { S: 'minecraft:string' },
    out: ['minecraft:lead', 2]
  });
});
