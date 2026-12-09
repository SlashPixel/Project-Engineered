const EBF_KANTHAL_RECIPE = 'modern_industrialization:materials/kanthal/blast_furnace/dust';
const EBF_SUPERCONDUCTOR_RECIPE = 'modern_industrialization:materials/blast_furnace/superconductor';

ServerEvents.recipes(event => {
  const retier = (id, change) => {
    const recipes = readRecipes(event, { id: id });
    Object.keys(recipes).forEach(found => {
      const json = recipes[found];
      change(json);
      replaceRecipes(event, [{ id: found, json: electricOnly(json) }], []);
    });
  };

  retier(EBF_KANTHAL_RECIPE, json => {
    json.eu = 64;
  });
  retier(EBF_SUPERCONDUCTOR_RECIPE, json => {
    json.eu = 512;
    json.fluid_inputs = [{ fluid: 'modern_industrialization:argon', amount: 1250 }];
  });

  ['minecraft:smelting', 'minecraft:blasting'].forEach(type => {
    ['tungsten', 'nichrome'].forEach(material => {
      event.remove({ type: type, output: `#c:ingots/${material}` });
      event.remove({ type: type, output: `#c:nuggets/${material}` });
    });
  });

  mi.blast_furnace('blast_furnace/tungsten_ingot', {
    eu: 128,
    duration: 600,
    items: [['#c:dusts/tungsten', 1]],
    out: [['modern_industrialization:tungsten_ingot', 1]]
  });
  mi.blast_furnace('blast_furnace/tungsten_nugget', {
    eu: 128,
    duration: 60,
    items: [['#c:tiny_dusts/tungsten', 1]],
    out: [['modern_industrialization:tungsten_nugget', 1]]
  });

  [
    ['dust', 1],
    ['tiny_dust', 1]
  ].forEach(form => {
    mi.mixer(`mixer/nichrome_${form[0]}`, {
      eu: 2,
      duration: 100,
      items: [
        [`#c:${form[0]}s/nickel`, 4],
        [`#c:${form[0]}s/chromium`, 1]
      ],
      out: [[`modern_industrialization:nichrome_${form[0]}`, 5]]
    });
  });
  mi.blast_furnace('blast_furnace/nichrome_ingot', {
    eu: 32,
    duration: 400,
    items: [['#c:dusts/nichrome', 1]],
    out: [['modern_industrialization:nichrome_ingot', 1]]
  });
  mi.blast_furnace('blast_furnace/nichrome_nugget', {
    eu: 32,
    duration: 40,
    items: [['#c:tiny_dusts/nichrome', 1]],
    out: [['modern_industrialization:nichrome_nugget', 1]]
  });
});
