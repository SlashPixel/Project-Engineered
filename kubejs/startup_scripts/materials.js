const CUSTOM_ORES = JSON.parse(JsonIO.toString(JsonIO.read('kubejs/config/custom_ores.json'))).ores;

const VEIN_MINERALS = JSON.parse(JsonIO.toString(JsonIO.read('kubejs/config/vein_minerals.json'))).minerals;

const DUST_MATERIALS = [
  { id: 'glass', name: 'Glass', color: 0xbfe6ee },
  { id: 'limestone', name: 'Limestone', color: 0xd9d3bd },
  { id: 'silica', name: 'Silica', color: 0xe8e4da }
];

MIMaterialEvents.addMaterials(event => {
  event.createMaterial('Wrought Iron', 'wrought_iron', 0xc4ac6c, builder => {
    builder.materialSet('metallic').addParts('ingot', 'dust', 'tiny_dust').defaultRecipes().forgeHammerRecipes();
  });

  event.createMaterial('Nichrome', 'nichrome', 0x96988c, builder => {
    builder
      .materialSet('metallic')
      .addParts('dust', 'tiny_dust', 'ingot', 'nugget', 'double_ingot', 'plate', 'wire', 'coil')
      .block('copper')
      .cable('mv')
      .defaultRecipes();
  });

  DUST_MATERIALS.forEach(material => {
    event.createMaterial(material.name, material.id, material.color, builder => {
      builder.materialSet('dull').addParts('dust', 'tiny_dust').defaultRecipes();
    });
  });

  CUSTOM_ORES.forEach(ore => {
    event.createMaterial(ore.name, ore.id, parseInt(ore.main.slice(1), 16), builder => {
      builder
        .materialSet('stone')
        .ore({ ore_set: ore.shape, generate: false }, `minecraft:${ore.host}`)
        .rawMetal('iron', false);
    });
  });

  VEIN_MINERALS.forEach(mineral => {
    event.createMaterial(mineral.name, mineral.id, parseInt(mineral.color.slice(1), 16), builder => {
      builder.materialSet('stone');
      if (mineral.drop) builder.addExternalPart('raw_metal', mineral.drop);
      else builder.rawMetal('iron', false);
      Object.keys(mineral.ores || {}).forEach(host => {
        builder.ore({ ore_set: mineral.ores[host], generate: false }, `minecraft:${host}`);
      });
    });
  });
});

MIMaterialEvents.modifyMaterial('bauxite', event => {
  event.builder.rawMetal('iron', false);
});

MIMaterialEvents.modifyMaterial('tungsten', event => {
  event.builder.addParts('wire', 'coil').cable('hv');
});
