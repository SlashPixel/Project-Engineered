const EBF_KANTHAL_RECIPE = 'modern_industrialization:materials/kanthal/blast_furnace/dust';
const EBF_SUPERCONDUCTOR_RECIPE = 'modern_industrialization:materials/blast_furnace/superconductor';

ServerEvents.recipes(event => {
  editRecipe(event, EBF_KANTHAL_RECIPE, json => {
    json.eu = global.EBF_COIL_TIERS.nichrome.eu;
    electricOnly(json);
  });
  editRecipe(event, EBF_SUPERCONDUCTOR_RECIPE, json => {
    json.eu = global.EBF_COIL_TIERS.tungsten.eu;
    json.fluid_inputs = [{ fluid: 'modern_industrialization:argon', amount: 1250 }];
    electricOnly(json);
  });

  ['minecraft:smelting', 'minecraft:blasting'].forEach(type => {
    Object.keys(global.EBF_COIL_TIERS).forEach(material => {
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

  ['dust', 'tiny_dust'].forEach(form => {
    mi.mixer(`mixer/nichrome_${form}`, {
      eu: 2,
      duration: 100,
      items: [
        [`#c:${form}s/nickel`, 4],
        [`#c:${form}s/chromium`, 1]
      ],
      out: [[`modern_industrialization:nichrome_${form}`, 5]]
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
