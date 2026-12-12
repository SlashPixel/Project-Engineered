// priority: -500
const STONE_FURNACE = 'custommachinery:stone_furnace';
const STONE_FURNACE_ITEM = 'custommachinery:stone_furnace';

const STONE_FURNACE_SHELL = [
  ['BBB', 'BBB', 'BBB'],
  ['SSS', 'SmS', 'SAS'],
  [' B ', 'BCB', ' B ']
];

const STONE_FURNACE_KEYS = {
  B: ['minecraft:stone_bricks', 'minecraft:hopper'],
  S: ['minecraft:stone_bricks', 'minecraft:hopper', 'minecraft:air'],
  A: ['minecraft:air'],
  C: ['minecraft:campfire[lit=true]']
};

const STONE_FURNACE_TIME_MULT = 1.5;
const STONE_FURNACE_METALS = [
  'iron',
  'copper',
  'gold',
  'tin',
  'lead',
  'silver',
  'nickel',
  'zinc',
  'osmium',
  'antimony'
];
const STONE_FURNACE_EXCLUDED = ['aluminum', 'uranium', 'platinum', 'titanium', 'tungsten', 'iridium'];

ServerEvents.recipes(event => {
  crafting.shaped('stone_furnace', {
    pattern: ['SSS', 'SKS', 'SCS'],
    key: { S: 'minecraft:stone', K: machineIngredient('clay_kiln'), C: 'kubejs:furnace_core' },
    out: STONE_FURNACE_ITEM
  });

  const furnace = (name, input, outputs, time) => {
    [1, 2].forEach(batch => {
      const builder = cm
        .builder(STONE_FURNACE, Math.ceil(time * STONE_FURNACE_TIME_MULT))
        .priority(batch == 1 ? 0 : 1)
        .requireStructure(STONE_FURNACE_SHELL, STONE_FURNACE_KEYS)
        .requireItem(`${batch}x ${input}`, ['input'])
        .requireFuel(batch);
      outputs.forEach(output => {
        for (let i = 0; i < (output.chance === undefined ? 1 : batch); i++) {
          builder.produceItem(Item.of(output.item, output.chance === undefined ? output.count * batch : output.count), [
            output.slot || 'output'
          ]);
          if (output.chance !== undefined) builder.chance(output.chance);
        }
      });
      builder.id(`kubejs:stone_furnace/${name}${batch == 1 ? '' : '_x2'}`);
    });
  };

  STONE_FURNACE_METALS.forEach(metal => {
    const raw = `#c:raw_materials/${metal}`;
    const nugget = AlmostUnified.getTagTargetItem(`c:nuggets/${metal}`);
    if (Ingredient.of(raw).isEmpty() || nugget.isEmpty()) return;
    furnace(
      `nuggets/${metal}`,
      raw,
      [
        { item: nugget.id, count: 4 },
        { item: nugget.id, count: 1, chance: 0.5 }
      ],
      200
    );
  });

  const smelting = [];
  const modRecipes = readRecipes(event, { type: 'minecraft:smelting' });
  const sources = Object.keys(modRecipes)
    .map(id => ({ id: id, json: modRecipes[id] }))
    .concat(PACK_SMELTING);
  sources.forEach(source => {
    const json = source.json;
    const inputs = Array.isArray(json.ingredient) ? json.ingredient : [json.ingredient];
    const result = typeof json.result == 'string' ? { id: json.result } : json.result;
    inputs.forEach((input, index) => {
      smelting.push({
        id: source.id.replace(/[^a-z0-9]+/g, '_') + (inputs.length > 1 ? '_' + index : ''),
        input: input.tag ? '#' + input.tag : input.item,
        result: result.id,
        count: result.count || 1,
        time: json.cookingtime || 200
      });
    });
  });

  smelting.forEach(entry => {
    if (!entry.input) return;
    const excluded = STONE_FURNACE_EXCLUDED.some(metal =>
      ['ingots', 'nuggets'].some(part => Ingredient.of(`#c:${part}/${metal}`).test(Item.of(entry.result)))
    );
    if (excluded) return;
    const outputs = [{ item: entry.result, count: entry.count }];
    if (entry.result === 'minecraft:charcoal') {
      outputs.push({ item: 'modern_industrialization:wood_ash_dust', count: 1, slot: 'output_2' });
    }
    furnace(`smelting/${entry.id}`, entry.input, outputs, entry.time);
  });
});
