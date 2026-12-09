ServerEvents.recipes(() => {
  const kiln = (input, output) => {
    cm.builder('custommachinery:clay_kiln', 300)
      .requireBlock(['minecraft:campfire[lit=true]'], true, 0, -1, 0, 0, -1, 0)
      .requireItem(input)
      .produceItem(output)
      .id(`kubejs:kiln/${String(input).replace(/[^a-z0-9]+/g, '_')}`);
  };

  BRICKS.forEach(brick => kiln(`kubejs:unfired_${brick.id}`, brick.output));
  kiln('create:limestone', 'kubejs:quicklime');
  kiln('ceramicbucket:unfired_clay_bucket', 'ceramicbucket:ceramic_bucket');
  kiln('minecraft:cobblestone', 'minecraft:stone');
  kiln('kubejs:unfired_clay_kiln', machineStack('clay_kiln'));
});
