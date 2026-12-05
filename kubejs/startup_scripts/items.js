StartupEvents.registry('item', event => {
  event
    .create('brick_mould')
    .displayName('Brick Mould')
    .maxDamage(256)
    .unstackable()
    .texture('kubejs:item/generated/brick_mould');

  event.create('unfired_brick').displayName('Unfired Brick').texture('kubejs:item/generated/unfired_brick');
  event
    .create('unfired_nether_brick')
    .displayName('Unfired Nether Brick')
    .texture('kubejs:item/generated/unfired_nether_brick');
  event
    .create('unfired_fire_clay_brick')
    .displayName('Unfired Fire Clay Brick')
    .texture('kubejs:item/generated/unfired_fire_clay_brick');
  event
    .create('unfired_fire_brick')
    .displayName('Unfired Crucible Brick')
    .texture('kubejs:item/generated/unfired_fire_brick');

  event.create('unfired_clay_kiln').displayName('Unfired Clay Kiln');

  event.create('unfired_stone_brick').texture('kubejs:item/generated/unfired_stone_brick');
  event.create('stone_brick').texture('kubejs:item/generated/stone_brick');
  event.create('quicklime').texture('kubejs:item/generated/quicklime');
  event.create('slaked_lime').texture('kubejs:item/generated/slaked_lime');
  event.create('mortar').texture('kubejs:item/generated/mortar');

  ['beef', 'chicken', 'fish', 'mutton', 'pork', 'rabbit'].forEach(meat =>
    event
      .create(`salted_${meat}_strips`)
      .displayName(`Raw Salted ${meat.charAt(0).toUpperCase() + meat.slice(1)} Strips`)
      .texture(`kubejs:item/generated/salted_${meat}_strips`)
      .food(food => food.nutrition(1).saturation(0.1).effect('minecraft:hunger', 600, 0, 0.3))
  );
});
