const MOULD = 'kubejs:brick_mould';

const COOKING_TYPES = ['minecraft:smelting', 'minecraft:blasting', 'minecraft:smoking', 'minecraft:campfire_cooking'];

ServerEvents.recipes(event => {
  crafting.shaped('brick_mould', {
    pattern: ['SSS', 'S S', 'SSS'],
    key: { S: 'minecraft:stick' },
    out: MOULD
  });

  event.remove({ id: 'productivemetalworks:crafting/fire_clay' });

  BRICKS.forEach(brick => {
    const unfired = `modern_industrialization:unfired_${brick.id}_ingot`;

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
