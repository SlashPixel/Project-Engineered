const FORGE_HAMMER = 'modern_industrialization:forge_hammer';
const TOOL_SUFFIX = '_with_tool';
const DEFAULT_DAMAGE = 20;

ServerEvents.recipes(event => {
  event.remove({ id: /^immersiveengineering:crafting\/plate_.+_hammering$/ });
  crafting.shaped(FORGE_HAMMER, {
    pattern: ['___', ' i ', 'iBi'],
    key: { _: 'minecraft:heavy_weighted_pressure_plate', i: 'minecraft:iron_ingot', B: '#c:storage_blocks/iron' },
    out: FORGE_HAMMER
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
});
