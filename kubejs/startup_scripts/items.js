global.SURVEY_BODIES = ['mercury', 'venus', 'mars', 'pluto', 'io', 'europa', 'titan'];

StartupEvents.registry('item', event => {
  event.create('brick_mould').maxDamage(256).unstackable().texture('kubejs:item/generated/brick_mould');

  event.create('unfired_brick');
  event.create('unfired_nether_brick');
  event.create('unfired_fire_clay_brick');
  event.create('unfired_fire_brick');

  event.create('unfired_clay_kiln');
  event.create('stone_age_well');

  event.create('unfired_stone_brick');
  event.create('stone_brick');
  event.create('quicklime');
  event.create('slaked_lime');
  event.create('mortar');
  event.create('biomass_meal').texture('kubejs:item/generated/biomass_meal');
  event.create('rubber').texture('kubejs:item/generated/rubber');
  event
    .create('lemonade')
    .textures({ layer0: 'minecraft:item/potion_overlay', layer1: 'minecraft:item/potion' })
    .color(0, 0xf2d43a)
    .maxStackSize(16)
    .useAnimation('drink')
    .food(food => food.nutrition(3).saturation(0.4).usingConvertsTo('minecraft:glass_bottle'));

  global.SURVEY_BODIES.forEach(body => event.create(`${body}_survey`).texture('minecraft:item/map'));

  ['beef', 'chicken', 'fish', 'mutton', 'pork', 'rabbit'].forEach(meat =>
    event
      .create(`salted_${meat}_strips`)
      .texture(`kubejs:item/generated/salted_${meat}_strips`)
      .food(food => food.nutrition(1).saturation(0.1).effect('minecraft:hunger', 600, 0, 0.3))
  );
});
