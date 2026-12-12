ServerEvents.recipes(() => {
  const kiln = (input, output) => {
    cm.builder('custommachinery:clay_kiln', 300)
      .requireBlock(['minecraft:campfire[lit=true]'], true, 0, -1, 0, 0, -1, 0)
      .requireItem(input)
      .produceItem(output)
      .id(`kubejs:kiln/${String(input).replace(/[^a-z0-9]+/g, '_')}`);
  };

  BRICKS.forEach(brick => kiln(`modern_industrialization:unfired_${brick.id}_ingot`, brick.output));
  kiln('create:limestone', 'modern_industrialization:quicklime_dust');
  kiln('ceramicbucket:unfired_clay_bucket', 'ceramicbucket:ceramic_bucket');
  kiln('minecraft:cobblestone', 'minecraft:stone');
  kiln('#minecraft:logs_that_burn', 'modern_industrialization:wood_ash_dust');
  kiln('kubejs:unfired_clay_kiln', machineStack('clay_kiln'));
});
