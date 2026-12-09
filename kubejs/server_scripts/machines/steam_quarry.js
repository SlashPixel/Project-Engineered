// priority: -1000
const STEAM_QUARRY = 'modern_industrialization:steam_quarry';
const STEAM_QUARRY_EU = 32;
const STEAM_QUARRY_TICKS = 600;
const ONLY_STEAM_QUARRY = 'only_steam_quarry';
const NOT_STEAM_QUARRY = 'not_steam_quarry';
const QUARRY_BLOCK_REGISTRY = Java.loadClass('net.minecraft.core.registries.BuiltInRegistries').BLOCK;

function isSteamQuarry(context) {
  const block = context.getBlockEntity().getBlockState().getBlock();
  return String(QUARRY_BLOCK_REGISTRY.getKey(block)) == STEAM_QUARRY;
}

function quarryCondition(customId) {
  return { type: 'modern_industrialization:custom', custom_id: customId };
}

MIRecipeEvents.customCondition(event => {
  event.register(
    ONLY_STEAM_QUARRY,
    (context, recipe) => isSteamQuarry(context),
    Text.translate('condition.kubejs.only_steam_quarry')
  );
  event.register(
    NOT_STEAM_QUARRY,
    (context, recipe) => !isSteamQuarry(context),
    Text.translate('condition.kubejs.not_steam_quarry')
  );
});

ServerEvents.recipes(event => {
  const recipes = readRecipes(event, { type: 'modern_industrialization:quarry' });
  Object.keys(recipes).forEach(id => {
    const electric = recipes[id];
    const steam = JSON.parse(JSON.stringify(electric));
    const conditions = electric.process_conditions || [];

    electric.process_conditions = conditions.concat([quarryCondition(NOT_STEAM_QUARRY)]);
    steam.process_conditions = conditions.concat([quarryCondition(ONLY_STEAM_QUARRY)]);
    steam.eu = STEAM_QUARRY_EU;
    steam.duration = STEAM_QUARRY_TICKS;

    replaceRecipes(event, [{ id: id, json: electric }], []);
    addRecipe('steam_quarry/' + id.split('/').pop(), steam, { conditions: steam['neoforge:conditions'] });
  });
});
