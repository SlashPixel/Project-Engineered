const ELECTRODE_RECIPE = 'immersiveengineering:bottling/graphite_electrode';

ServerEvents.recipes(event => {
  const recipes = readRecipes(event, { id: ELECTRODE_RECIPE });
  const json = recipes[ELECTRODE_RECIPE];
  if (json === undefined) return;

  json.inputs = json.inputs.filter(input => input.item !== 'immersiveengineering:mold_rod');
  json.results = json.results.filter(result => result.id !== 'immersiveengineering:mold_rod');
  replaceRecipes(event, [{ id: ELECTRODE_RECIPE, json: json }], []);
});
