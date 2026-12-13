const FORGE_HAMMER = 'modern_industrialization:forge_hammer';
const TOOL_SUFFIX = '_with_tool';
const DEFAULT_DAMAGE = 20;

const HAMMER_REMOVED = ['bone_meal_from_block', 'bone_meal_from_bone', 'sand', 'gravel'].flatMap(name => {
  const id = 'modern_industrialization:vanilla_recipes/forge_hammer/' + name;
  return [id, id + TOOL_SUFFIX];
});

ServerEvents.recipes(event => {
  HAMMER_REMOVED.forEach(id => event.remove({ id }));
  event.remove({ id: /^immersiveengineering:crafting\/plate_.+_hammering$/ });
  crafting.shaped(FORGE_HAMMER, {
    pattern: ['___', ' i ', 'iBi'],
    key: { _: 'minecraft:heavy_weighted_pressure_plate', i: 'minecraft:iron_ingot', B: '#c:storage_blocks/iron' },
    out: FORGE_HAMMER
  });
  mi.forge_hammer('modern_industrialization:materials/battery_alloy/forge_hammer/ingot_to_double_ingot_with_tool', {
    damage: DEFAULT_DAMAGE,
    count: 2,
    in: '#c:ingots/battery_alloy',
    out: 'modern_industrialization:battery_alloy_double_ingot'
  });

  const recipes = readRecipes(event, { type: FORGE_HAMMER });
  const rewrites = [];
  const removals = [];

  Object.keys(recipes).forEach(id => {
    const json = recipes[id];
    if (json.damage !== undefined) return;

    const toolId = id + TOOL_SUFFIX;
    const toolJson = recipes[toolId];

    json.damage = toolJson && toolJson.damage !== undefined ? toolJson.damage : DEFAULT_DAMAGE;
    removals.push(id);
    rewrites.push({ id: toolId, json: json });
  });

  replaceRecipes(event, rewrites, removals);
  HAMMER_REMOVED.forEach(id => event.remove({ id }));
});
