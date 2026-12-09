const ROD_CAST = 'productivemetalworks:rod_cast';
const INGOT_MB = 90;

ServerEvents.recipes(event => {
  const recipes = readRecipes(event, { type: 'productivemetalworks:item_casting' });
  const rewrites = [];

  Object.keys(recipes).forEach(id => {
    const json = recipes[id];
    const cast = json.cast && json.cast.item;
    const result = json.result && json.result.id;
    if (cast !== ROD_CAST || !result || result.indexOf('_rod') < 0) return;
    if (json.fluid.amount !== INGOT_MB / 2) return;

    json.fluid.amount = INGOT_MB;
    rewrites.push({ id: id, json: json });
  });

  warnIfNothingMatched('rod_casting', rewrites);
  replaceRecipes(event, rewrites, []);
});
