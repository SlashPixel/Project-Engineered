const CREOSOTE_PER_COAL_COKING = 250;
const PRIMITIVE_COKING_TICKS = 2400;
const MI_COKING_TICKS = 1200;
const MI_COKE_OVEN_COAL_RECIPES = [
  'modern_industrialization:materials/coke_oven/coke',
  'modern_industrialization:materials/coke_oven/coke_dust'
];

ServerEvents.recipes(event => {
  mi.primitive_coke_oven('primitive_coke_oven/coal_to_coal_coke', {
    eu: 1,
    duration: PRIMITIVE_COKING_TICKS,
    items: [['minecraft:coal', 1]],
    out: [['immersiveengineering:coal_coke', 1]],
    fluidOut: [['modern_industrialization:creosote', CREOSOTE_PER_COAL_COKING]]
  });

  MI_COKE_OVEN_COAL_RECIPES.forEach(id => {
    const json = readRecipes(event, { id: id })[id];
    if (!json || !json.fluid_outputs) return;
    json.duration = MI_COKING_TICKS;
    const isList = Array.isArray(json.fluid_outputs);
    const outputs = (isList ? json.fluid_outputs : [json.fluid_outputs]).map(output => ({
      fluid: output.fluid,
      amount: CREOSOTE_PER_COAL_COKING
    }));
    json.fluid_outputs = isList ? outputs : outputs[0];
    replaceRecipes(event, [{ id: id, json: json }], []);
  });

  mi.primitive_coke_oven('primitive_coke_oven/logs_to_charcoal', {
    eu: 1,
    duration: 200,
    items: [['#minecraft:logs_that_burn', 1]],
    out: [
      ['minecraft:charcoal', 1],
      ['kubejs:wood_ash', 1]
    ]
  });

  mi.coke_oven('coke_oven/logs_to_charcoal', {
    eu: 2,
    duration: 100,
    items: [['#minecraft:logs_that_burn', 1]],
    out: [
      ['minecraft:charcoal', 1],
      ['kubejs:wood_ash', 1]
    ]
  });

  mi.primitive_coke_oven('primitive_coke_oven/charcoal_to_coal_coke', {
    eu: 1,
    duration: PRIMITIVE_COKING_TICKS,
    items: [['minecraft:charcoal', 2]],
    out: [['immersiveengineering:coal_coke', 1]]
  });

  mi.coke_oven('coke_oven/charcoal_to_coal_coke', {
    eu: 2,
    duration: MI_COKING_TICKS,
    items: [['minecraft:charcoal', 2]],
    out: [['immersiveengineering:coal_coke', 1]]
  });

  event
    .custom({
      type: 'industrialization_overdrive:pyrolyse_oven',
      eu: 8,
      duration: 160,
      item_inputs: [{ item: 'minecraft:charcoal', amount: 1 }],
      item_outputs: [{ item: 'immersiveengineering:coal_coke', amount: 1 }]
    })
    .id('kubejs:pyrolyse_oven/charcoal_to_coal_coke');

  crafting.shaped('primitive_coke_oven', {
    pattern: ['BBB', 'BFB', 'BBB'],
    key: { B: 'minecraft:brick', F: 'kubejs:furnace_core' },
    out: 'mi_tweaks:primitive_coke_oven',
    category: 'misc'
  });

  event.remove({ id: 'modern_industrialization:steam_age/fireclay/coke_oven' });
  event.remove({ id: 'modern_industrialization:steam_age/fireclay/packer/coke_oven' });
  crafting.shaped('coke_oven_from_primitive', {
    pattern: ['BBB', 'SPS', 'BBB'],
    key: {
      B: 'minecraft:brick',
      S: 'modern_industrialization:steam_bucket',
      P: 'mi_tweaks:primitive_coke_oven'
    },
    out: 'modern_industrialization:coke_oven',
    category: 'misc'
  });
});
