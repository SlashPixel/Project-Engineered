ServerEvents.recipes(event => {
  event
    .shaped('minecraft:saddle', [' L ', 'L#L'], { L: 'minecraft:leather', '#': 'minecraft:iron_ingot' })
    .id('kubejs:backport/saddle');

  event.remove({ id: 'minecraft:lead' });
  event.shaped('2x minecraft:lead', ['SS ', 'SS ', '  S'], { S: 'minecraft:string' }).id('kubejs:backport/lead');
});
