// priority: -1000
ServerEvents.recipes(event => {
  const config = JSON.parse(JsonIO.toString(JsonIO.read('kubejs/config/fluid_unification.json')));
  const replacements = {};
  Object.keys(config).forEach(preferred => config[preferred].forEach(other => (replacements[other] = preferred)));

  // Mekanism chemicals share IDs with its fluids, so chemical fields are never touched.
  // In Mekanism's own recipes only fields named as fluids are swapped, since chemical outputs are just "output".
  // No local variables in here: Rhino fails on them when a function calls itself.
  function swap(value, fluidFieldsOnly, inFluidField) {
    if (typeof value == 'string') {
      if (fluidFieldsOnly && !inFluidField) return value;
      return replacements[value] === undefined ? value : replacements[value];
    }
    if (Array.isArray(value)) return value.map(entry => swap(entry, fluidFieldsOnly, inFluidField));
    if (value !== null && typeof value == 'object') {
      return Object.keys(value).reduce((acc, key) => {
        acc[key] =
          key.indexOf('chemical') >= 0
            ? value[key]
            : swap(value[key], fluidFieldsOnly, inFluidField || key.indexOf('fluid') >= 0);
        return acc;
      }, {});
    }
    return value;
  }

  const rewrites = [];
  event.forEachRecipe({}, recipe => {
    const original = JsonIO.toString(recipe.originalJson);
    if (!Object.keys(replacements).some(id => original.indexOf('"' + id + '"') >= 0)) return;
    const parsed = JSON.parse(original);
    const json = swap(
      parsed,
      String(parsed.type).startsWith('mekanism') && parsed.type != 'mekanism:evaporating',
      false
    );
    if (JSON.stringify(json) == JSON.stringify(parsed)) return;
    rewrites.push({ id: String(recipe.getId()), json: json });
  });

  rewrites.forEach(rewrite => {
    delete rewrite.json['neoforge:conditions'];
    event.remove({ id: rewrite.id });
    event.custom(rewrite.json).id(rewrite.id);
  });
  console.info(`fluid unification rewrote ${rewrites.length} recipes`);
});
