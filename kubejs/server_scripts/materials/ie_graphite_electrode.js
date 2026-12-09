const ELECTRODE_RECIPE = 'immersiveengineering:bottling/graphite_electrode';

ServerEvents.recipes(event => {
  editRecipe(event, ELECTRODE_RECIPE, json => {
    json.inputs = json.inputs.filter(input => input.item !== 'immersiveengineering:mold_rod');
    json.results = json.results.filter(result => result.id !== 'immersiveengineering:mold_rod');
  });
});
