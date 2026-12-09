const MOULD = 'kubejs:brick_mould';

const COOKING_TYPES = ['minecraft:smelting', 'minecraft:blasting', 'minecraft:smoking', 'minecraft:campfire_cooking'];

const BRICKS = [
  { id: 'brick', output: 'minecraft:brick', input: 'minecraft:clay_ball' },
  { id: 'nether_brick', output: 'minecraft:nether_brick', input: 'minecraft:netherrack', count: 4 },
  {
    id: 'fire_clay_brick',
    output: 'modern_industrialization:fire_clay_brick',
    input: 'modern_industrialization:fire_clay_dust'
  },
  { id: 'fire_brick', output: 'productivemetalworks:fire_brick', input: 'productivemetalworks:fire_clay' },
  { id: 'stone_brick', output: 'kubejs:stone_brick', input: 'minecraft:stone', count: 4 }
];

ServerEvents.recipes(event => {
  crafting.shaped('brick_mould', {
    pattern: ['SSS', 'S S', 'SSS'],
    key: { S: 'minecraft:stick' },
    out: MOULD
  });

  event.remove({ id: 'productivemetalworks:crafting/fire_clay' });

  BRICKS.forEach(brick => {
    const unfired = `kubejs:unfired_${brick.id}`;

    COOKING_TYPES.forEach(type => event.remove({ output: brick.output, type, not: { input: unfired } }));

    crafting.damaging(unfired, {
      pattern: ['III', 'IMI', 'III'],
      key: { I: brick.input, M: MOULD },
      out: [unfired, brick.count || 2],
      damages: MOULD
    });

    cooking.smelting(`smelting_${brick.id}`, { in: unfired, out: brick.output, xp: 0.1 });
  });
});
