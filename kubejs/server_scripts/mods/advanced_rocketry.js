ServerEvents.recipes(event => {
  global.SURVEY_BODIES.forEach(body => {
    const name = body.charAt(0).toUpperCase() + body.slice(1);

    crafting.shapeless(`rocketry/${body}_chip`, {
      category: 'misc',
      ingredients: [
        { type: 'neoforge:components', items: 'adv_rocketry:planet_id_chip', components: {}, strict: true },
        `kubejs:${body}_survey`
      ],
      out: {
        id: 'adv_rocketry:planet_id_chip',
        count: 1,
        components: {
          'projectengineered:body': `projectengineered:${body}`,
          'minecraft:item_name': JSON.stringify(`${name} Guidance Chip`)
        }
      }
    });
  });
});
