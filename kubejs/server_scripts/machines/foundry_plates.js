const FOUNDRY_CAST_AMOUNTS = {
  'productivemetalworks:plate_cast': 180,
  'productivemetalworks:rod_cast': 90
};
const FOUNDRY_GEAR_CAST = 'productivemetalworks:gear_cast';

ServerEvents.recipes(event => {
  const casting = readRecipes(event, { type: 'productivemetalworks:item_casting' });
  const rewrites = [];
  const removals = ['productivemetalworks:casting/cast/gear'];

  Object.keys(casting).forEach(id => {
    const json = casting[id];
    const cast = json.cast && json.cast.item ? String(json.cast.item) : '';

    if (cast === FOUNDRY_GEAR_CAST) {
      removals.push(id);
    } else if (FOUNDRY_CAST_AMOUNTS[cast] !== undefined && json.fluid) {
      json.fluid.amount = FOUNDRY_CAST_AMOUNTS[cast];
      delete json['neoforge:conditions'];
      rewrites.push({ id: id, json: json });
    }
  });

  warnIfNothingMatched('foundry casting', rewrites);
  replaceRecipes(event, rewrites, removals);
  event.remove({ id: /^productivemetalworks:melting\/gears\// });
});
