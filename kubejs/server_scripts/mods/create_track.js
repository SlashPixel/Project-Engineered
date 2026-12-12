ServerEvents.recipes(() => {
  crafting.shaped('create_track_from_rods', {
    pattern: ['R R', 'SSS'],
    key: { R: '#c:rods/iron', S: 'minecraft:stone_slab' },
    out: ['create:track', 2]
  });
});
