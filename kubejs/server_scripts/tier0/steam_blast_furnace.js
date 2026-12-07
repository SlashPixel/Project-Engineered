// priority: -1000
const STEAM_BLAST_FURNACE = 'modern_industrialization:steam_blast_furnace';
const NOT_STEAM_BLAST_FURNACE = 'not_steam_blast_furnace';
const STEAM_BLAST_FURNACE_RECIPES = ['kubejs:blast_furnace/steel_from_wrought_iron'];

const BuiltInRegistries = Java.loadClass('net.minecraft.core.registries.BuiltInRegistries');

MIRecipeEvents.customCondition(event => {
  event.register(
    NOT_STEAM_BLAST_FURNACE,
    (context, recipe) => {
      const block = context.getBlockEntity().getBlockState().getBlock();
      return String(BuiltInRegistries.BLOCK.getKey(block)) != STEAM_BLAST_FURNACE;
    },
    Text.translate('condition.kubejs.not_steam_blast_furnace')
  );
});

ServerEvents.recipes(event => {
  const recipes = readRecipes(event, { type: 'modern_industrialization:blast_furnace' });
  Object.keys(recipes).forEach(id => {
    if (STEAM_BLAST_FURNACE_RECIPES.includes(id)) return;
    const json = recipes[id];
    json.process_conditions = (json.process_conditions || []).concat([
      { type: 'modern_industrialization:custom', custom_id: NOT_STEAM_BLAST_FURNACE }
    ]);
    event.remove({ id: id });
    event.custom(json).id(id);
  });
});
