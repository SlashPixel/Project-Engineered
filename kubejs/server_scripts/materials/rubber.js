const CITRUS_JUICE = [
  ['lime', 40],
  ['lemon', 50],
  ['orange', 60],
  ['grapefruit', 80]
];

ServerEvents.recipes(() => {
  CITRUS_JUICE.forEach(([fruit, amount]) => {
    mi.squeezer(`squeezer/citrus_juice_from_${fruit}`, {
      eu: 2,
      duration: 100,
      items: [[`#c:fruits/${fruit}`, 1]],
      fluidOut: [['kubejs:citrus_juice', amount]]
    });

    hp.pressing(`pressing/citrus_juice_from_${fruit}`, {
      in: `#c:fruits/${fruit}`,
      inputCount: 1,
      fluidOut: ['kubejs:citrus_juice', amount]
    });
  });

  mi.mixer('mixer/crude_rubber_dust', {
    eu: 2,
    duration: 100,
    fluids: [
      ['industrialforegoing:latex', 100],
      ['kubejs:citrus_juice', 50]
    ],
    out: [['modern_industrialization:crude_rubber_dust', 1]]
  });

  crafting.shapeless('lemonade', {
    ingredients: [
      { type: 'bucketlib:fluid', fluid: 'kubejs:citrus_juice' },
      'minecraft:sugar',
      'minecraft:sugar',
      'minecraft:glass_bottle',
      'minecraft:glass_bottle',
      'minecraft:glass_bottle',
      'minecraft:glass_bottle'
    ],
    out: ['kubejs:lemonade', 4],
    category: 'misc'
  });

  mi.mixer('mixer/lemonade', {
    eu: 2,
    duration: 100,
    items: [
      ['minecraft:sugar', 2],
      ['minecraft:glass_bottle', 4]
    ],
    fluids: [['kubejs:citrus_juice', 1000]],
    out: [['kubejs:lemonade', 4]]
  });

  addRecipe('alloy_smelter/rubber', {
    type: 'extended_industrialization:alloy_smelter',
    eu: 4,
    duration: 400,
    item_inputs: miInputs([
      ['modern_industrialization:crude_rubber_dust', 8],
      ['#c:dusts/sulfur', 1]
    ]),
    item_outputs: miOutputs([['kubejs:rubber', 9]])
  });
});
