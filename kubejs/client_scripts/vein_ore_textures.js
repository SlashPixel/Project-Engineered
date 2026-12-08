const VEIN_ORE_TEXTURES = [
  ['magnetite_ore', 'coal_ore', 'stone', '#2C3038'],
  ['deepslate_magnetite_ore', 'deepslate_coal_ore', 'deepslate', '#2C3038'],
  ['chalcopyrite_ore', 'copper_ore', 'stone', '#C9A23C'],
  ['deepslate_chalcopyrite_ore', 'deepslate_copper_ore', 'deepslate', '#C9A23C'],
  ['pentlandite_ore', 'iron_ore', 'stone', '#B8964A'],
  ['deepslate_pentlandite_ore', 'deepslate_iron_ore', 'deepslate', '#B8964A'],
  ['pyrite_ore', 'gold_ore', 'stone', '#C8B35A'],
  ['deepslate_pyrite_ore', 'deepslate_gold_ore', 'deepslate', '#C8B35A'],
  ['graphite_ore', 'coal_ore', 'stone', '#4A4E55'],
  ['deepslate_graphite_ore', 'deepslate_coal_ore', 'deepslate', '#4A4E55'],
  ['barite_ore', 'nether_quartz_ore', 'netherrack', '#E8E2D4'],
  ['cobaltite_ore', 'nether_gold_ore', 'netherrack', '#C9C3C6'],
  ['realgar_ore', 'nether_quartz_ore', 'netherrack', '#D6452B'],
  ['nether_pyrite_ore', 'nether_gold_ore', 'netherrack', '#C8B35A'],
  ['pentlandite_ore_sample', 'iron_ore', 'stone', '#B8964A'],
  ['salt_ore_sample', 'iron_ore', 'stone', '#E9E4E0'],
  ['apatite_ore_sample', 'iron_ore', 'stone', '#3FA7A0'],
  ['sulfur_ore_sample', 'iron_ore', 'stone', '#E3D335'],
  ['stibnite_ore_sample', 'iron_ore', 'stone', '#8C93A0'],
  ['pyrite_ore_sample', 'iron_ore', 'stone', '#C8B35A'],
  ['barite_ore_sample', 'iron_ore', 'stone', '#E8E2D4'],
  ['wolframite_ore_sample', 'iron_ore', 'stone', '#4B3F4F']
];

const VEIN_RAW_COLORS = [
  ['magnetite', '#2C3038'],
  ['chalcopyrite', '#C9A23C'],
  ['pentlandite', '#B8964A'],
  ['pyrite', '#C8B35A'],
  ['barite', '#E8E2D4'],
  ['cobaltite', '#C9C3C6'],
  ['realgar', '#D6452B']
];

const VEIN_RAW_FROM_ORE = [
  ['hematite', 'geolosys:block/stone/hematite', 'stone'],
  ['limonite', 'geolosys:block/stone/limonite', 'stone'],
  ['malachite', 'geolosys:block/stone/malachite', 'stone'],
  ['azurite', 'geolosys:block/stone/azurite', 'stone'],
  ['cassiterite', 'geolosys:block/stone/cassiterite', 'stone'],
  ['teallite', 'geolosys:block/stone/teallite', 'stone'],
  ['galena', 'geolosys:block/stone/galena', 'stone'],
  ['sphalerite', 'geolosys:block/stone/sphalerite', 'stone'],
  ['bauxite', 'geolosys:block/stone/bauxite', 'stone'],
  ['autunite', 'geolosys:block/stone/autunite', 'stone'],
  ['stibnite', 'ftbmaterials:block/antimony_nether_ore', 'netherrack'],
  ['nether_gold', 'geolosys:block/nether/gold', 'netherrack'],
  ['ancient_debris', 'geolosys:block/nether/ancient_debris', 'netherrack']
];

function veinOreTint(event, oreSource, hostSource) {
  const pixels = event.loadTexture(oreSource).pixels;
  const host = event.loadTexture(hostSource).pixels;
  const ore = [];
  for (let i = 0; i < pixels.length; i++) {
    let under = host[i % host.length];
    if (isOpaque(pixels[i]) && colorDistance(pixels[i], under) > ORE_MASK_DISTANCE) ore.push(pixels[i]);
  }
  if (ore.length === 0) {
    for (let i = 0; i < pixels.length; i++) {
      if (isOpaque(pixels[i])) ore.push(pixels[i]);
    }
  }
  ore.sort((a, b) => pixelLuminance(a) - pixelLuminance(b));
  const lit = ore.slice(Math.floor(ore.length / 4));
  const sum = [0, 0, 0];
  lit.forEach(pixel => pixelRgb(pixel).forEach((channel, i) => (sum[i] += channel)));
  return sum.map(total => Math.round(total / lit.length));
}

ClientEvents.generateAssets('after_mods', event => {
  VEIN_ORE_TEXTURES.forEach(row => {
    event.texture(
      `projectengineered:block/generated/${row[0]}`,
      recolorOreTexture(
        event,
        `minecraft:block/${row[1]}`,
        `minecraft:block/${row[2]}`,
        paletteFromBase(hexToRgb(row[3]))
      )
    );
  });
  VEIN_RAW_COLORS.forEach(row => {
    event.texture(
      `projectengineered:item/generated/raw_${row[0]}`,
      recolorTexture(event, 'minecraft:item/raw_iron', paletteFromBase(hexToRgb(row[1])))
    );
  });
  VEIN_RAW_FROM_ORE.forEach(row => {
    event.texture(
      `projectengineered:item/generated/raw_${row[0]}`,
      recolorTexture(
        event,
        'minecraft:item/raw_iron',
        paletteFromBase(veinOreTint(event, row[1], `minecraft:block/${row[2]}`))
      )
    );
  });
});
