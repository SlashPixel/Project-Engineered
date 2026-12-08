const EBF_KANTHAL_RECIPE = 'modern_industrialization:materials/kanthal/blast_furnace/dust';
const EBF_SUPERCONDUCTOR_RECIPE = 'modern_industrialization:materials/blast_furnace/superconductor';

ServerEvents.tags('item', event => {
  ['dust', 'ingot', 'plate', 'wire'].forEach(part => {
    event.add(`c:${part}s`, `kubejs:nichrome_${part}`);
    event.add(`c:${part}s/nichrome`, `kubejs:nichrome_${part}`);
  });
  event.add('c:wires', 'kubejs:tungsten_wire');
  event.add('c:wires/tungsten', 'kubejs:tungsten_wire');
});

ServerEvents.recipes(event => {
  const retier = (id, change) => {
    const recipes = readRecipes(event, { id: id });
    Object.keys(recipes).forEach(found => {
      const json = recipes[found];
      change(json);
      replaceRecipes(event, [{ id: found, json: json }], []);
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
    event.remove({ type: type, output: '#c:ingots/tungsten' });
    event.remove({ type: type, output: '#c:nuggets/tungsten' });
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

  mi.mixer('mixer/nichrome_dust', {
    eu: 2,
    duration: 100,
    items: [
      ['#c:dusts/nickel', 4],
      ['#c:dusts/chromium', 1]
    ],
    out: [['kubejs:nichrome_dust', 5]]
  });
  mi.blast_furnace('blast_furnace/nichrome_ingot', {
    eu: 32,
    duration: 400,
    items: [['#c:dusts/nichrome', 1]],
    out: [['kubejs:nichrome_ingot', 1]]
  });
  mi.compressor('compressor/nichrome_plate', {
    eu: 2,
    duration: 200,
    items: [['#c:ingots/nichrome', 2]],
    out: [['kubejs:nichrome_plate', 2]]
  });

  ['nichrome', 'tungsten'].forEach(material => {
    const wire = `kubejs:${material}_wire`;
    const cable = `kubejs:${material}_cable`;
    const coil = `kubejs:${material}_coil`;

    mi.wiremill(`wiremill/${material}_wire`, {
      eu: 2,
      duration: 200,
      items: [[`#c:plates/${material}`, 1]],
      out: [[wire, 2]]
    });
    crafting.shaped(`${material}_cable`, {
      pattern: ['RRR', 'WWW', 'RRR'],
      key: { R: 'modern_industrialization:rubber_sheet', W: wire },
      out: [cable, 3]
    });
    mi.packer(`packer/${material}_cable`, {
      eu: 2,
      duration: 100,
      items: [
        ['modern_industrialization:rubber_sheet', 6],
        [wire, 3]
      ],
      out: [[cable, 3]]
    });
    crafting.shaped(`${material}_coil`, {
      pattern: ['CCC', 'C C', 'CCC'],
      key: { C: cable },
      out: coil
    });
    mi.assembler(`assembler/${material}_coil`, {
      eu: 8,
      duration: 200,
      items: [[cable, 8]],
      out: [[coil, 1]]
    });
  });
});
