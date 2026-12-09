// priority: -1000
const STEAM_BLAST_FURNACE = 'modern_industrialization:steam_blast_furnace';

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
  const rewrites = Object.keys(recipes).map(id => ({ id: id, json: electricOnly(unifyCoke(recipes[id])) }));
  replaceRecipes(event, rewrites, []);
});
