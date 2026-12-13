// priority: 1000
let RECIPE_EVENT = null;
const PACK_SMELTING = [];

ServerEvents.recipes(event => {
  RECIPE_EVENT = event;
  PACK_SMELTING.length = 0;
});

function readRecipes(event, filter) {
  const recipes = {};
  event.forEachRecipe(filter, recipe => {
    recipes[String(recipe.getId())] = JSON.parse(JsonIO.toString(recipe.originalJson));
  });
  [].concat(filter.or || filter).forEach(wanted => {
    if (typeof wanted.id == 'string' && recipes[wanted.id] === undefined) {
      console.warn(`recipe not found, left unchanged: ${wanted.id}`);
    }
  });
  return recipes;
}

function warnIfNothingMatched(pass, rewrites) {
  if (rewrites.length === 0) console.warn(`${pass} matched no recipes`);
}

function replaceRecipes(event, rewrites, removals) {
  removals.forEach(id => event.remove({ id: id }));
  rewrites.forEach(rewrite => {
    event.remove({ id: rewrite.id });
    event.custom(rewrite.json).id(rewrite.id);
  });
}

function editRecipe(event, id, edit) {
  const json = readRecipes(event, { id: id })[id];
  if (json === undefined || edit(json) === false) return;

  delete json['neoforge:conditions'];
  replaceRecipes(event, [{ id: id, json: json }], []);
}

function ingredient(value) {
  if (Array.isArray(value)) return value.map(ingredient);
  if (typeof value == 'object') return value;
  return value.charAt(0) == '#' ? { tag: value.substring(1) } : { item: value };
}

function stack(value) {
  if (typeof value == 'string') return { id: value, count: 1 };
  if (Array.isArray(value)) return { id: value[0], count: value[1] || 1 };
  return value;
}

function ingredientMap(keys) {
  const mapped = {};
  Object.keys(keys).forEach(symbol => {
    mapped[symbol] = ingredient(keys[symbol]);
  });
  return mapped;
}

function compact(json) {
  const result = {};
  Object.keys(json).forEach(key => {
    if (json[key] !== undefined) result[key] = json[key];
  });
  return result;
}

function fullRecipeId(id) {
  return id.indexOf(':') < 0 ? 'kubejs:' + id : id;
}

function machineItem(machine) {
  return {
    id: 'custommachinery:custom_machine_item',
    count: 1,
    components: { 'custommachinery:machine': 'custommachinery:' + machine }
  };
}

function machineIngredient(machine) {
  return {
    type: 'neoforge:components',
    items: 'custommachinery:custom_machine_item',
    components: machineItem(machine).components,
    strict: false
  };
}

function machineStack(machine) {
  return Item.of(`custommachinery:custom_machine_item[custommachinery:machine="custommachinery:${machine}"]`);
}

const BLOCK_REGISTRY = Java.loadClass('net.minecraft.core.registries.BuiltInRegistries').BLOCK;

function isMachineBlock(context, id) {
  return String(BLOCK_REGISTRY.getKey(context.getBlockEntity().getBlockState().getBlock())) == id;
}

function addRecipe(id, json, options) {
  const fullId = fullRecipeId(id);
  RECIPE_EVENT.remove({ id: fullId });
  json['neoforge:conditions'] = (options || {}).conditions;
  RECIPE_EVENT.custom(JSON.parse(JSON.stringify(compact(json)))).id(fullId);
}

function miInputs(entries) {
  return entries.map(entry => {
    const spec = ingredient(entry[0]);
    spec.amount = entry[1];
    if (entry[2] !== undefined) spec.probability = entry[2];
    return spec;
  });
}

function miOutputs(entries) {
  return entries.map(entry => {
    const spec = { item: entry[0], amount: entry[1] };
    if (entry[2] !== undefined) spec.probability = entry[2];
    return spec;
  });
}

function miFluids(entries, key) {
  return entries.map(entry => {
    const spec = { amount: entry[1] };
    spec[key] = entry[0];
    if (entry[2] !== undefined) spec.probability = entry[2];
    return spec;
  });
}

const MI_MACHINES = [
  'assembler',
  'blast_furnace',
  'centrifuge',
  'chemical_reactor',
  'coke_oven',
  'compressor',
  'cutting_machine',
  'distillery',
  'electrolyzer',
  'furnace',
  'implosion_compressor',
  'macerator',
  'mixer',
  'packer',
  'polarizer',
  'primitive_coke_oven',
  'squeezer',
  'unpacker',
  'vacuum_freezer',
  'wiremill'
];

const NOT_STEAM_BLAST_FURNACE = 'not_steam_blast_furnace';

function electricOnly(json) {
  json.process_conditions = (json.process_conditions || []).concat([
    { type: 'modern_industrialization:custom', custom_id: NOT_STEAM_BLAST_FURNACE }
  ]);
  return json;
}

const mi = {};

MI_MACHINES.forEach(machine => {
  mi[machine] = (id, o) => {
    const json = {
      type: 'modern_industrialization:' + machine,
      eu: o.eu,
      duration: o.duration,
      item_inputs: o.items ? miInputs(o.items) : undefined,
      fluid_inputs: o.fluids ? miFluids(o.fluids, 'fluid') : undefined,
      item_outputs: o.out ? miOutputs(o.out) : undefined,
      fluid_outputs: o.fluidOut ? miFluids(o.fluidOut, 'fluid') : undefined
    };
    addRecipe(id, machine === 'blast_furnace' && !o.steam ? electricOnly(json) : json, o);
  };
});

mi.forge_hammer = (id, o) =>
  addRecipe(
    id,
    {
      type: 'modern_industrialization:forge_hammer',
      damage: o.damage,
      count: o.count,
      ingredient: ingredient(o.in),
      result: stack(o.out)
    },
    o
  );

const WATER_BUCKET = { type: 'bucketlib:fluid', fluid: 'minecraft:water' };

const crafting = {
  shaped: (id, o) =>
    addRecipe(
      id,
      {
        type: 'minecraft:crafting_shaped',
        category: o.category,
        pattern: o.pattern,
        key: ingredientMap(o.key),
        result: stack(o.out)
      },
      o
    ),
  shapeless: (id, o) =>
    addRecipe(
      id,
      {
        type: 'minecraft:crafting_shapeless',
        category: o.category,
        ingredients: o.ingredients.map(ingredient),
        result: stack(o.out)
      },
      o
    ),
  damaging: (id, o) => {
    const fullId = fullRecipeId(id);
    const result = stack(o.out);
    RECIPE_EVENT.remove({ id: fullId });
    const recipe = RECIPE_EVENT.shaped(Item.of(result.id, result.count), o.pattern, o.key).damageIngredient(o.damages);
    if (o.modify) recipe.modifyResult(o.modify);
    recipe.id(fullId);
  }
};

const cm = {
  builder: (machine, time) => RECIPE_EVENT.recipes.custommachinery.custom_machine(machine, time)
};

const cooking = {};

['smelting', 'blasting', 'smoking', 'campfire_cooking'].forEach(kind => {
  cooking[kind] = (id, o) => {
    const json = {
      type: 'minecraft:' + kind,
      category: o.category,
      ingredient: ingredient(o.in),
      result: stack(o.out),
      experience: o.xp,
      cookingtime: o.time
    };
    if (kind === 'smelting') PACK_SMELTING.push({ id: fullRecipeId(id), json: json });
    addRecipe(id, json, o);
  };
});

const hp = {
  grinding: (id, o) =>
    addRecipe(
      id,
      {
        type: 'horsepowered:grinding',
        ingredient: ingredient(o.in),
        result: stack(o.out),
        secondary: o.secondary ? stack(o.secondary) : undefined,
        secondaryChance: o.secondaryChance,
        time: o.time
      },
      o
    ),
  drying: (id, o) =>
    addRecipe(
      id,
      {
        type: 'horsepowered:drying',
        ingredient: ingredient(o.in),
        result: stack(o.out),
        time: o.time
      },
      o
    ),
  pressing: (id, o) =>
    addRecipe(
      id,
      {
        type: 'horsepowered:pressing',
        ingredient: ingredient(o.in),
        inputCount: o.inputCount,
        result: o.out ? stack(o.out) : undefined,
        fluidResult: o.fluidOut ? { id: o.fluidOut[0], amount: o.fluidOut[1] } : undefined
      },
      o
    ),
  trapping: (id, o) =>
    addRecipe(
      id,
      {
        type: 'horsepowered:trapping',
        bait: ingredient(o.bait),
        baitConsumeChance: o.baitConsumeChance,
        baitConsumed: o.baitConsumed,
        biome: o.biome,
        entity: o.entity,
        time: o.time,
        waterlogged: o.waterlogged
      },
      o
    )
};

const pnc = {
  pressureChamber: (id, o) =>
    addRecipe(
      id,
      {
        type: 'pneumaticcraft:pressure_chamber',
        inputs: o.in.map(entry => Object.assign(ingredient(entry[0]), { count: entry[1] })),
        pressure: o.pressure,
        results: o.out.map(stack)
      },
      o
    ),
  explosion: (id, o) =>
    addRecipe(
      id,
      {
        type: 'pneumaticcraft:explosion_crafting',
        input: Object.assign(ingredient(o.in[0]), { count: o.in[1] }),
        loss_rate: o.lossRate,
        results: o.out.map(stack)
      },
      o
    )
};

function ncItems(entries) {
  return entries.map(entry => ({ count: entry[1] || 1, ingredient: ingredient(entry[0]) }));
}

function ncFluids(entries) {
  return entries.map(entry => ({ amount: entry[1], ingredient: { fluid: entry[0] } }));
}

const nc = {
  fluidExtractor: (id, o) =>
    addRecipe(
      id,
      {
        type: 'nuclearcraftneohaul:extractor_recipe',
        itemIngredients: ncItems(o.items),
        itemProducts: ncItems(o.out || []),
        fluidProducts: ncFluids(o.fluidOut),
        powerModifier: o.power || 1.0,
        radiation: 0.0,
        timeModifier: o.time || 1.0
      },
      o
    ),
  ingotFormer: (id, o) =>
    addRecipe(
      id,
      {
        type: 'nuclearcraftneohaul:ingot_former_recipe',
        fluidIngredients: ncFluids(o.fluids),
        itemProducts: ncItems(o.out),
        powerModifier: o.power || 1.0,
        radiation: 0.0,
        timeModifier: o.time || 1.0
      },
      o
    )
};
