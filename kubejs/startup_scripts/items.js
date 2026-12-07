StartupEvents.registry('item', event => {
  event.create('brick_mould').maxDamage(256).unstackable().texture('kubejs:item/generated/brick_mould');

  event.create('unfired_brick').texture('kubejs:item/generated/unfired_brick');
  event.create('unfired_nether_brick').texture('kubejs:item/generated/unfired_nether_brick');
  event.create('unfired_fire_clay_brick').texture('kubejs:item/generated/unfired_fire_clay_brick');
  event.create('unfired_fire_brick').texture('kubejs:item/generated/unfired_fire_brick');

  event.create('unfired_clay_kiln');
  event.create('stone_age_well');

  event.create('unfired_stone_brick').texture('kubejs:item/generated/unfired_stone_brick');
  event.create('stone_brick').texture('kubejs:item/generated/stone_brick');
  event.create('quicklime').texture('kubejs:item/generated/quicklime');
  event.create('slaked_lime').texture('kubejs:item/generated/slaked_lime');
  event.create('mortar').texture('kubejs:item/generated/mortar');

  ['beef', 'chicken', 'fish', 'mutton', 'pork', 'rabbit'].forEach(meat =>
    event
      .create(`salted_${meat}_strips`)
      .texture(`kubejs:item/generated/salted_${meat}_strips`)
      .food(food => food.nutrition(1).saturation(0.1).effect('minecraft:hunger', 600, 0, 0.3))
  );
});
