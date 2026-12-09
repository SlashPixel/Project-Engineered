ServerEvents.recipes(() => {
  hp.trapping('trapping/horse', {
    bait: 'minecraft:hay_block',
    baitConsumeChance: 10.0,
    baitConsumed: true,
    entity: 'minecraft:horse',
    time: 1800
  });

  hp.trapping('trapping/cat', {
    bait: '#c:foods/raw_fish',
    baitConsumeChance: 10.0,
    baitConsumed: true,
    entity: 'minecraft:cat',
    time: 1500
  });

  hp.trapping('trapping/wolf', {
    bait: '#c:foods/raw_meat',
    baitConsumeChance: 10.0,
    baitConsumed: true,
    entity: 'minecraft:wolf',
    time: 1500
  });
});
