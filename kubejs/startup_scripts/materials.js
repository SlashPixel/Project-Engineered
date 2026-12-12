const CUSTOM_ORES = JSON.parse(JsonIO.toString(JsonIO.read('kubejs/config/custom_ores.json'))).ores;

const VEIN_MINERALS = JSON.parse(JsonIO.toString(JsonIO.read('kubejs/config/vein_minerals.json'))).minerals;

const MI_MATERIALS = JSON.parse(JsonIO.toString(JsonIO.read('kubejs/config/mi_materials.json')));

const oreSpec = (shape, xp) => {
  let spec = { ore_set: shape, generate: false };
  if (xp) {
    spec.min_xp = xp[0];
    spec.max_xp = xp[1];
  }
  return spec;
};

const applyMaterial = (builder, spec) => {
  if (spec.set) builder.materialSet(spec.set);
  if (spec.main) builder.setMainPart(spec.main);
  Object.keys(spec.external || {}).forEach(part => builder.addExternalPart(part, spec.external[part]));
  (spec.parts || []).forEach(part => builder.addParts(part));
  if (spec.block) builder.block(spec.block);
  if (spec.raw && spec.rawBlock === false) builder.rawMetal(spec.raw, false);
  else if (spec.raw) builder.rawMetal(spec.raw);
  if (spec.cable) builder.cable(spec.cable);
  Object.keys(spec.ores || {}).forEach(host => builder.ore(oreSpec(spec.ores[host], spec.xp), `minecraft:${host}`));
  if (spec.recipes) builder.defaultRecipes();
};

const BRICK_MATERIALS = [
  { id: 'stone_brick', name: 'Stone Brick', color: 0xaeaeae },
  { id: 'unfired_brick', name: 'Unfired Brick', color: 0xcfa68d },
  { id: 'unfired_fire_brick', name: 'Unfired Crucible Brick', color: 0xdacb8f },
  { id: 'unfired_fire_clay_brick', name: 'Unfired Fire Clay Brick', color: 0xd2c6ad },
  { id: 'unfired_nether_brick', name: 'Unfired Nether Brick', color: 0x965a5c },
  { id: 'unfired_stone_brick', name: 'Unfired Stone Brick', color: 0xb2b2a9 }
];

const DUST_MATERIALS = [
  { id: 'glass', name: 'Glass', color: 0xbfe6ee },
  { id: 'limestone', name: 'Limestone', color: 0xd9d3bd },
  { id: 'silica', name: 'Silica', color: 0xe8e4da },
  { id: 'quicklime', name: 'Quicklime', color: 0xefe8cc },
  { id: 'slaked_lime', name: 'Slaked Lime', color: 0xf4f2e8 },
  { id: 'wood_ash', name: 'Wood Ash', color: 0xc8b89e },
  { id: 'crude_rubber', name: 'Crude Rubber', color: 0xccb47a }
];

MIMaterialEvents.addMaterials(event => {
  event.createMaterial('Biomass', 'biomass', 0xa4a05c, builder => {
    builder.materialSet('dull').addParts('crushed_dust');
  });

  BRICK_MATERIALS.forEach(material => {
    event.createMaterial(material.name, material.id, material.color, builder => {
      builder.materialSet('stone').addParts('ingot');
    });
  });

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
      if (mineral.main) builder.setMainPart(mineral.main).addParts(mineral.main);
      else if (mineral.drop) builder.addExternalPart('raw_metal', mineral.drop);
      else builder.rawMetal('iron', false);
      Object.keys(mineral.ores || {}).forEach(host => {
        builder.ore(oreSpec(mineral.ores[host], mineral.xp), `minecraft:${host}`);
      });
    });
  });

  Object.keys(MI_MATERIALS.create).forEach(id => {
    let spec = MI_MATERIALS.create[id];
    event.createMaterial(spec.name, id, parseInt(spec.color.slice(1), 16), builder => {
      applyMaterial(builder, spec);
      builder.defaultRecipes();
      if (!spec.main) builder.forgeHammerRecipes();
    });
  });
});

MIMaterialEvents.modifyMaterial('bauxite', event => {
  event.builder.rawMetal('iron', false);
});

Object.keys(MI_MATERIALS.extend).forEach(id => {
  MIMaterialEvents.modifyMaterial(id, event => applyMaterial(event.builder, MI_MATERIALS.extend[id]));
});
