// priority: -100
const ROD_ID = /_rod$/;

ServerEvents.recipes(event => {
  const recipes = readRecipes(event, { type: 'modern_industrialization:forge_hammer' });
  const rewrites = [];

  Object.keys(recipes).forEach(id => {
    const json = recipes[id];
    const result = json.result;
    if (!result || !ROD_ID.test(result.id) || result.id.indexOf('blaze') >= 0) return;
    if (!(result.count > 1)) return;

    result.count = result.count / 2;
    rewrites.push({ id: id, json: json });
  });

  replaceRecipes(event, rewrites, []);
});
