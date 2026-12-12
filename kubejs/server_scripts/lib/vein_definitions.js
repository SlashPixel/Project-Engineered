// priority: 900
const VEIN_KINDS = {
  lignite: {
    block: 'modern_industrialization:lignite_coal_ore',
    deepslate: 'modern_industrialization:deepslate_lignite_coal_ore',
    drop: 'modern_industrialization:lignite_coal'
  },
  pyrite: {
    block: 'modern_industrialization:pyrite_ore',
    deepslate: 'modern_industrialization:deepslate_pyrite_ore',
    drop: 'modern_industrialization:raw_pyrite'
  },
  graphite: {
    block: 'modern_industrialization:graphite_ore',
    deepslate: 'modern_industrialization:deepslate_graphite_ore',
    drop: 'modern_industrialization:graphite_dust'
  },
  vanilla_coal: { block: 'minecraft:coal_ore', deepslate: 'minecraft:deepslate_coal_ore', drop: 'minecraft:coal' },
  quartz: { block: 'geolosys:quartz_ore', deepslate: 'geolosys:deepslate_quartz_ore', drop: 'minecraft:quartz' },
  malachite: {
    block: 'geolosys:malachite_ore',
    deepslate: 'geolosys:deepslate_malachite_ore',
    drop: 'modern_industrialization:raw_malachite'
  },
  azurite: {
    block: 'geolosys:azurite_ore',
    deepslate: 'geolosys:deepslate_azurite_ore',
    drop: 'modern_industrialization:raw_azurite'
  },
  vanilla_copper: {
    block: 'minecraft:copper_ore',
    deepslate: 'minecraft:deepslate_copper_ore',
    drop: 'minecraft:raw_copper'
  },
  chalcopyrite: {
    block: 'modern_industrialization:chalcopyrite_ore',
    deepslate: 'modern_industrialization:deepslate_chalcopyrite_ore',
    drop: 'modern_industrialization:raw_chalcopyrite'
  },
  gold: { block: 'geolosys:gold_ore', deepslate: 'geolosys:deepslate_gold_ore', drop: 'minecraft:raw_gold' },
  hematite: {
    block: 'geolosys:hematite_ore',
    deepslate: 'geolosys:deepslate_hematite_ore',
    drop: 'modern_industrialization:raw_hematite'
  },
  magnetite: {
    block: 'modern_industrialization:magnetite_ore',
    deepslate: 'modern_industrialization:deepslate_magnetite_ore',
    drop: 'modern_industrialization:raw_magnetite'
  },
  vanilla_iron: { block: 'minecraft:iron_ore', deepslate: 'minecraft:deepslate_iron_ore', drop: 'minecraft:raw_iron' },
  bauxite: {
    block: 'geolosys:bauxite_ore',
    deepslate: 'geolosys:deepslate_bauxite_ore',
    drop: 'modern_industrialization:raw_bauxite'
  },
  limonite: {
    block: 'geolosys:limonite_ore',
    deepslate: 'geolosys:deepslate_limonite_ore',
    drop: 'modern_industrialization:raw_limonite'
  },
  vanilla_gold: { block: 'minecraft:gold_ore', deepslate: 'minecraft:deepslate_gold_ore', drop: 'minecraft:raw_gold' },
  cassiterite: {
    block: 'geolosys:cassiterite_ore',
    deepslate: 'geolosys:deepslate_cassiterite_ore',
    drop: 'modern_industrialization:raw_cassiterite'
  },
  teallite: {
    block: 'geolosys:teallite_ore',
    deepslate: 'geolosys:deepslate_teallite_ore',
    drop: 'modern_industrialization:raw_teallite'
  },
  fluorite: {
    block: 'mekanism:fluorite_ore',
    deepslate: 'mekanism:deepslate_fluorite_ore',
    drop: 'mekanism:fluorite_gem'
  },
  galena: {
    block: 'geolosys:galena_ore',
    deepslate: 'geolosys:deepslate_galena_ore',
    drop: 'modern_industrialization:raw_galena'
  },
  sphalerite: {
    block: 'geolosys:sphalerite_ore',
    deepslate: 'geolosys:deepslate_sphalerite_ore',
    drop: 'modern_industrialization:raw_sphalerite'
  },
  pentlandite: {
    block: 'modern_industrialization:pentlandite_ore',
    deepslate: 'modern_industrialization:deepslate_pentlandite_ore',
    drop: 'modern_industrialization:raw_pentlandite'
  },
  platinum: {
    block: 'geolosys:platinum_ore',
    deepslate: 'geolosys:deepslate_platinum_ore',
    drop: 'modern_industrialization:raw_platinum'
  },
  cinnabar: {
    block: 'geolosys:cinnabar_ore',
    deepslate: 'geolosys:deepslate_cinnabar_ore',
    drop: 'minecraft:redstone'
  },
  kimberlite: {
    block: 'geolosys:kimberlite_ore',
    deepslate: 'geolosys:deepslate_kimberlite_ore',
    drop: 'minecraft:diamond'
  },
  beryl: { block: 'geolosys:beryl_ore', deepslate: 'geolosys:deepslate_beryl_ore', drop: 'minecraft:emerald' },
  apatite: {
    block: 'modern_industrialization:apatite_ore',
    deepslate: 'modern_industrialization:deepslate_apatite_ore',
    drop: 'modern_industrialization:raw_apatite'
  },
  lapis: { block: 'geolosys:lapis_ore', deepslate: 'geolosys:deepslate_lapis_ore', drop: 'minecraft:lapis_lazuli' },
  ruby: {
    block: 'modern_industrialization:ruby_ore',
    deepslate: 'modern_industrialization:deepslate_ruby_ore',
    drop: 'modern_industrialization:raw_ruby'
  },
  sapphire: {
    block: 'modern_industrialization:sapphire_ore',
    deepslate: 'modern_industrialization:deepslate_sapphire_ore',
    drop: 'modern_industrialization:raw_sapphire'
  },
  salt: {
    block: 'modern_industrialization:salt_ore',
    deepslate: 'modern_industrialization:deepslate_salt_ore',
    drop: 'modern_industrialization:salt_dust'
  },
  niter: {
    block: 'modern_industrialization:niter_ore',
    deepslate: 'modern_industrialization:deepslate_niter_ore',
    drop: 'modern_industrialization:raw_niter'
  },
  autunite: {
    block: 'geolosys:autunite_ore',
    deepslate: 'geolosys:deepslate_autunite_ore',
    drop: 'modern_industrialization:raw_autunite'
  },
  vanilla_redstone: {
    block: 'minecraft:redstone_ore',
    deepslate: 'minecraft:deepslate_redstone_ore',
    drop: 'minecraft:redstone'
  },
  sulfur_nether: {
    block: 'modern_industrialization:netherrack_sulfur_ore',
    drop: 'modern_industrialization:sulfur_dust'
  },
  nether_pyrite: {
    block: 'modern_industrialization:netherrack_pyrite_ore',
    drop: 'modern_industrialization:raw_pyrite'
  },
  realgar: { block: 'modern_industrialization:netherrack_realgar_ore', drop: 'modern_industrialization:raw_realgar' },
  cinnabar_nether: {
    block: 'modern_industrialization:netherrack_cinnabar_ore',
    drop: 'modern_industrialization:raw_cinnabar'
  },
  antimony_nether: {
    block: 'modern_industrialization:netherrack_antimony_ore',
    drop: 'modern_industrialization:raw_stibnite'
  },
  nether_gold: { block: 'geolosys:nether_gold_ore', drop: 'modern_industrialization:raw_nether_gold' },
  nether_quartz: { block: 'minecraft:nether_quartz_ore', drop: 'minecraft:quartz' },
  barite: { block: 'modern_industrialization:netherrack_barite_ore', drop: 'modern_industrialization:raw_barite' },
  cobaltite: {
    block: 'modern_industrialization:netherrack_cobaltite_ore',
    drop: 'modern_industrialization:raw_cobaltite'
  },
  mica: {
    block: 'modern_industrialization:mica_ore',
    deepslate: 'modern_industrialization:deepslate_mica_ore',
    drop: 'modern_industrialization:raw_mica'
  },
  magnesite: {
    block: 'modern_industrialization:magnesite_ore',
    deepslate: 'modern_industrialization:deepslate_magnesite_ore',
    drop: 'modern_industrialization:raw_magnesite'
  },
  silver: {
    block: 'modern_industrialization:silver_ore',
    deepslate: 'modern_industrialization:deepslate_silver_ore',
    drop: 'modern_industrialization:raw_silver'
  },
  tungsten: {
    block: 'modern_industrialization:tungsten_ore',
    deepslate: 'modern_industrialization:deepslate_tungsten_ore',
    drop: 'modern_industrialization:raw_tungsten'
  }
};

const VEIN_DEFINITIONS = {
  coal: {
    type: 'layer',
    y: [40, 120],
    radius: 150,
    depth: 5,
    weight: 40,
    sample: 'geolosys:lignite_ore_sample',
    ores: [
      ['lignite', 0.5],
      ['vanilla_coal', 0.4375],
      ['pyrite', 0.0625]
    ]
  },
  deep_coal: {
    type: 'layer',
    y: [0, 50],
    radius: 150,
    depth: 5,
    weight: 20,
    sample: 'geolosys:anthracite_coal_ore_sample',
    ores: [
      ['vanilla_coal', 0.6875],
      ['graphite', 0.25],
      ['quartz', 0.0625]
    ]
  },
  copper: {
    type: 'dense',
    y: [60, 120],
    size: 128,
    weight: 40,
    sample: 'geolosys:malachite_ore_sample',
    ores: [
      ['malachite', 0.5],
      ['azurite', 0.25],
      ['vanilla_copper', 0.1875],
      ['quartz', 0.0625]
    ]
  },
  deep_copper: {
    type: 'dense',
    y: [0, 60],
    size: 128,
    weight: 20,
    sample: 'geolosys:malachite_ore_sample',
    ores: [
      ['chalcopyrite', 0.5],
      ['pyrite', 0.25],
      ['quartz', 0.19],
      ['gold', 0.06]
    ]
  },
  iron: {
    type: 'dense',
    y: [20, 80],
    size: 128,
    weight: 40,
    sample: 'geolosys:hematite_ore_sample',
    ores: [
      ['hematite', 0.5],
      ['magnetite', 0.25],
      ['vanilla_iron', 0.1875],
      ['quartz', 0.0625]
    ]
  },
  tin: {
    type: 'dense',
    y: [30, 90],
    size: 128,
    weight: 20,
    sample: 'geolosys:cassiterite_ore_sample',
    ores: [
      ['cassiterite', 0.5],
      ['teallite', 0.25],
      ['quartz', 0.1875],
      ['fluorite', 0.0625]
    ]
  },
  lead: {
    type: 'dense',
    y: [0, 60],
    size: 128,
    weight: 40,
    sample: 'geolosys:galena_ore_sample',
    ores: [
      ['galena', 0.5],
      ['sphalerite', 0.25],
      ['silver', 0.12],
      ['fluorite', 0.07],
      ['quartz', 0.06]
    ]
  },
  nickel: {
    type: 'dense',
    y: [-50, 0],
    size: 128,
    weight: 8,
    sample: 'projectengineered:pentlandite_ore_sample',
    ores: [
      ['pentlandite', 0.5],
      ['chalcopyrite', 0.25],
      ['magnetite', 0.1875],
      ['platinum', 0.0625]
    ]
  },
  gold: {
    type: 'dense',
    y: [10, 60],
    size: 128,
    weight: 20,
    sample: 'geolosys:gold_ore_sample',
    ores: [
      ['gold', 0.5],
      ['quartz', 0.25],
      ['cinnabar', 0.1875],
      ['vanilla_gold', 0.0625]
    ]
  },
  diamond: {
    type: 'dike',
    y: [-64, 20],
    baseRadius: 6,
    weight: 3,
    sample: 'geolosys:kimberlite_ore_sample',
    ores: [
      ['kimberlite', 0.75],
      ['graphite', 0.25]
    ]
  },
  beryllium: {
    type: 'dike',
    y: [-30, 40],
    baseRadius: 8,
    weight: 20,
    sample: 'geolosys:beryl_ore_sample',
    ores: [
      ['mica', 0.4],
      ['beryl', 0.25],
      ['quartz', 0.25],
      ['apatite', 0.1]
    ]
  },
  lapis: {
    type: 'dense',
    y: [-40, 30],
    size: 128,
    weight: 8,
    sample: 'geolosys:lapis_ore_sample',
    ores: [
      ['lapis', 0.5],
      ['ruby', 0.25],
      ['sapphire', 0.19],
      ['pyrite', 0.06]
    ]
  },
  salt: {
    type: 'layer',
    y: [40, 90],
    radius: 150,
    depth: 5,
    weight: 40,
    sample: 'projectengineered:salt_ore_sample',
    ores: [
      ['salt', 0.5],
      ['niter', 0.3],
      ['magnesite', 0.2]
    ]
  },
  apatite: {
    type: 'layer',
    y: [30, 80],
    radius: 150,
    depth: 5,
    weight: 20,
    sample: 'projectengineered:apatite_ore_sample',
    ores: [
      ['apatite', 0.6875],
      ['fluorite', 0.25],
      ['autunite', 0.0625]
    ]
  },
  uranium: {
    type: 'dense',
    y: [-30, 40],
    size: 128,
    weight: 8,
    sample: 'geolosys:autunite_ore_sample',
    ores: [
      ['autunite', 0.5],
      ['galena', 0.25],
      ['quartz', 0.1875],
      ['fluorite', 0.0625]
    ]
  },
  redstone: {
    type: 'dense',
    y: [-64, -10],
    size: 128,
    weight: 40,
    sample: 'geolosys:cinnabar_ore_sample',
    ores: [
      ['vanilla_redstone', 0.5],
      ['cinnabar', 0.25],
      ['quartz', 0.1875],
      ['pyrite', 0.0625]
    ]
  },
  sulfur: {
    type: 'dense',
    y: [32, 100],
    size: 128,
    weight: 40,
    nether: true,
    sample: 'projectengineered:sulfur_ore_sample',
    ores: [
      ['sulfur_nether', 0.5],
      ['nether_pyrite', 0.25],
      ['realgar', 0.1875],
      ['cinnabar_nether', 0.0625]
    ]
  },
  mercury: {
    type: 'dense',
    y: [10, 80],
    size: 128,
    weight: 20,
    nether: true,
    sample: 'geolosys:cinnabar_ore_sample',
    ores: [
      ['cinnabar_nether', 0.5],
      ['realgar', 0.25],
      ['antimony_nether', 0.1875],
      ['nether_gold', 0.0625]
    ]
  },
  antimony: {
    type: 'dense',
    y: [10, 60],
    size: 128,
    weight: 20,
    nether: true,
    sample: 'projectengineered:stibnite_ore_sample',
    ores: [
      ['antimony_nether', 0.5],
      ['nether_quartz', 0.25],
      ['nether_gold', 0.1875],
      ['barite', 0.0625]
    ]
  },
  quartz: {
    type: 'dense',
    y: [10, 117],
    size: 128,
    weight: 40,
    nether: true,
    sample: 'geolosys:quartz_ore_sample',
    ores: [
      ['nether_quartz', 0.5],
      ['nether_gold', 0.25],
      ['nether_pyrite', 0.1875],
      ['barite', 0.0625]
    ]
  },
  pyrite: {
    type: 'dense',
    y: [10, 50],
    size: 128,
    weight: 20,
    nether: true,
    sample: 'projectengineered:pyrite_ore_sample',
    ores: [
      ['nether_pyrite', 0.5],
      ['cobaltite', 0.25],
      ['barite', 0.1875],
      ['sulfur_nether', 0.0625]
    ]
  },
  barite: {
    type: 'dense',
    y: [30, 100],
    size: 128,
    weight: 40,
    nether: true,
    sample: 'projectengineered:barite_ore_sample',
    ores: [
      ['barite', 0.5],
      ['nether_quartz', 0.25],
      ['nether_pyrite', 0.1875],
      ['cobaltite', 0.0625]
    ]
  }
};

const VEIN_SAMPLES_PER_CHUNK = 8;
const VEIN_FAIL_CHANCE = 0.05;
const VEIN_SPOILS = {
  overworld: [
    ['minecraft:gravel', 0.2],
    ['minecraft:cobblestone', 0.5],
    ['minecraft:cobbled_deepslate', 0.3]
  ],
  nether: [
    ['minecraft:gravel', 0.2],
    ['minecraft:netherrack', 0.5],
    ['minecraft:blackstone', 0.3]
  ]
};

function veinBiomeTag(name) {
  const vein = VEIN_DEFINITIONS[name];
  if (vein.biomes) return `projectengineered:vein/${name}`;
  return vein.biomeTag || (vein.nether ? 'minecraft:is_nether' : 'minecraft:is_overworld');
}

function veinBlocks(vein, host) {
  return vein.ores.map(ore => ({ block: VEIN_KINDS[ore[0]][host], chance: ore[1] }));
}

function veinDeposit(name) {
  const vein = VEIN_DEFINITIONS[name];
  const config = { yMin: vein.y[0], yMax: vein.y[1] };
  ['size', 'baseRadius', 'radius', 'depth'].forEach(field => {
    if (vein[field] !== undefined) config[field] = vein[field];
  });
  config.biomeTag = `#${veinBiomeTag(name)}`;
  config.blocks = { default: veinBlocks(vein, 'block') };
  if (vein.ores.every(ore => VEIN_KINDS[ore[0]].deepslate)) {
    config.blocks['minecraft:deepslate'] = veinBlocks(vein, 'deepslate');
  }
  config.samples = [{ block: vein.sample, chance: 1.0 }];
  config.generationWeight = vein.weight;
  config.averageSamplesPerChunk = VEIN_SAMPLES_PER_CHUNK;
  if (vein.nether) config.replacerTag = '#projectengineered:vein_nether_replaceable';
  return { type: `geolosys:deposit_${vein.type}`, config: config };
}

function veinMix(name) {
  const vein = VEIN_DEFINITIONS[name];
  const output = (id, chance) => ({ chance: chance, output: { id: id } });
  return {
    type: 'immersiveengineering:mineral_mix',
    biome_predicates: [[veinBiomeTag(name)]],
    fail_chance: VEIN_FAIL_CHANCE,
    ores: vein.ores.map(ore => output(VEIN_KINDS[ore[0]].block, ore[1])),
    sample_background: vein.nether ? 'minecraft:netherrack' : 'minecraft:stone',
    spoils: VEIN_SPOILS[vein.nether ? 'nether' : 'overworld'].map(spoil => output(spoil[0], spoil[1])),
    weight: vein.weight
  };
}

function veinInfo(name) {
  const vein = VEIN_DEFINITIONS[name];
  const extent = {};
  ['size', 'baseRadius', 'radius', 'depth'].forEach(field => {
    if (vein[field] !== undefined) extent[field] = vein[field];
  });
  return {
    type: 'projectengineered:vein_info',
    sample: vein.sample,
    ores: vein.ores.map(ore => ({
      block: VEIN_KINDS[ore[0]].block,
      deepslate: VEIN_KINDS[ore[0]].deepslate,
      drop: VEIN_KINDS[ore[0]].drop,
      chance: ore[1]
    })),
    y_min: vein.y[0],
    y_max: vein.y[1],
    shape: vein.type,
    extent: extent,
    weight: vein.weight,
    nether: vein.nether === true,
    biomes: vein.biomes || (vein.biomeTag ? [`#${vein.biomeTag}`] : []),
    fail_chance: VEIN_FAIL_CHANCE
  };
}
