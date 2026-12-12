const VEIN_NETHER_ORES = JSON.parse(JsonIO.toString(JsonIO.read('kubejs/config/vein_minerals.json')))
  .minerals.filter(mineral => (mineral.ores || {}).netherrack)
  .map(mineral => mineral.id);

const VEIN_NETHER_ROCK = [
  'minecraft:netherrack',
  'minecraft:basalt',
  'minecraft:smooth_basalt',
  'minecraft:blackstone',
  'minecraft:soul_soil',
  'minecraft:soul_sand'
];

ServerEvents.recipes(event => {
  event.remove({ type: 'immersiveengineering:mineral_mix', not: { mod: 'projectengineered' } });
});

ServerEvents.generateData('after_mods', event => {
  const links = {};
  Object.keys(VEIN_DEFINITIONS).forEach(name => {
    const vein = VEIN_DEFINITIONS[name];
    vein.ores
      .filter((ore, index) => index > 0 && ore[1] === vein.ores[1][1])
      .forEach(second => {
        const key = `${VEIN_KINDS[vein.ores[0][0]].block}+${VEIN_KINDS[second[0]].block}`;
        links[key] = `projectengineered:mineral/${name}`;
      });

    event.json(`projectengineered:deposits/${name}`, veinDeposit(name));
    if (vein.biomes) event.json(`projectengineered:tags/worldgen/biome/vein/${name}`, { values: vein.biomes });
  });
  event.json('projectengineered:vein_links/defaults', links);
});

ServerEvents.recipes(() => {
  Object.keys(VEIN_DEFINITIONS).forEach(name => {
    addRecipe(`projectengineered:mineral/${name}`, veinMix(name));
    addRecipe(`projectengineered:vein_info/${name}`, veinInfo(name));
  });
});

ServerEvents.tags('block', event => {
  VEIN_NETHER_ORES.forEach(mineral => {
    event.add('c:ores_in_ground/netherrack', `modern_industrialization:netherrack_${mineral}_ore`);
  });
  event.add('projectengineered:vein_nether_replaceable', VEIN_NETHER_ROCK);
  event.add('geolosys:supports_sample', VEIN_NETHER_ROCK);
});

const VEIN_ORE_DROPS = {
  'minecraft:coal': [
    'geolosys:anthracite_coal_ore',
    'geolosys:bituminous_coal_ore',
    'geolosys:coal_ore',
    'geolosys:deepslate_anthracite_coal_ore',
    'geolosys:deepslate_bituminous_coal_ore',
    'geolosys:deepslate_coal_ore'
  ],
  'modern_industrialization:lignite_coal': ['geolosys:lignite_ore', 'geolosys:deepslate_lignite_ore'],
  'modern_industrialization:raw_stibnite': ['modern_industrialization:netherrack_antimony_ore'],
  'modern_industrialization:raw_tungsten': [
    'modern_industrialization:deepslate_tungsten_ore',
    'modern_industrialization:tungsten_ore'
  ],
  'modern_industrialization:raw_ancient_debris': ['geolosys:ancient_debris_ore'],
  'modern_industrialization:raw_autunite': ['geolosys:autunite_ore', 'geolosys:deepslate_autunite_ore'],
  'modern_industrialization:raw_azurite': ['geolosys:azurite_ore', 'geolosys:deepslate_azurite_ore'],
  'modern_industrialization:raw_bauxite': ['geolosys:bauxite_ore', 'geolosys:deepslate_bauxite_ore'],
  'modern_industrialization:raw_cassiterite': ['geolosys:cassiterite_ore', 'geolosys:deepslate_cassiterite_ore'],
  'modern_industrialization:raw_galena': ['geolosys:deepslate_galena_ore', 'geolosys:galena_ore'],
  'minecraft:raw_gold': ['geolosys:deepslate_gold_ore', 'geolosys:gold_ore'],
  'modern_industrialization:raw_hematite': ['geolosys:deepslate_hematite_ore', 'geolosys:hematite_ore'],
  'modern_industrialization:raw_limonite': ['geolosys:deepslate_limonite_ore', 'geolosys:limonite_ore'],
  'modern_industrialization:raw_malachite': ['geolosys:deepslate_malachite_ore', 'geolosys:malachite_ore'],
  'modern_industrialization:raw_platinum': ['geolosys:deepslate_platinum_ore', 'geolosys:platinum_ore'],
  'modern_industrialization:raw_sphalerite': ['geolosys:deepslate_sphalerite_ore', 'geolosys:sphalerite_ore'],
  'modern_industrialization:raw_teallite': ['geolosys:deepslate_teallite_ore', 'geolosys:teallite_ore'],
  'modern_industrialization:raw_nether_gold': ['geolosys:nether_gold_ore'],
  'modern_industrialization:raw_barite': ['modern_industrialization:netherrack_barite_ore'],
  'modern_industrialization:raw_chalcopyrite': [
    'modern_industrialization:chalcopyrite_ore',
    'modern_industrialization:deepslate_chalcopyrite_ore'
  ],
  'modern_industrialization:raw_cobaltite': ['modern_industrialization:netherrack_cobaltite_ore'],
  'modern_industrialization:graphite_dust': [
    'modern_industrialization:deepslate_graphite_ore',
    'modern_industrialization:graphite_ore'
  ],
  'modern_industrialization:raw_magnetite': [
    'modern_industrialization:deepslate_magnetite_ore',
    'modern_industrialization:magnetite_ore'
  ],
  'modern_industrialization:raw_pentlandite': [
    'modern_industrialization:deepslate_pentlandite_ore',
    'modern_industrialization:pentlandite_ore'
  ],
  'modern_industrialization:raw_pyrite': [
    'modern_industrialization:deepslate_pyrite_ore',
    'modern_industrialization:netherrack_pyrite_ore',
    'modern_industrialization:pyrite_ore'
  ],
  'modern_industrialization:raw_realgar': ['modern_industrialization:netherrack_realgar_ore']
};

const VEIN_SAMPLE_DROPS = {
  'minecraft:coal': ['geolosys:anthracite_coal_ore_sample'],
  'modern_industrialization:lignite_coal': ['geolosys:lignite_ore_sample'],
  'modern_industrialization:raw_ancient_debris': ['geolosys:ancient_debris_ore_sample'],
  'modern_industrialization:raw_autunite': ['geolosys:autunite_ore_sample'],
  'modern_industrialization:raw_azurite': ['geolosys:azurite_ore_sample'],
  'modern_industrialization:raw_bauxite': ['geolosys:bauxite_ore_sample'],
  'modern_industrialization:raw_cassiterite': ['geolosys:cassiterite_ore_sample'],
  'modern_industrialization:raw_galena': ['geolosys:galena_ore_sample'],
  'minecraft:raw_gold': ['geolosys:gold_ore_sample'],
  'modern_industrialization:raw_hematite': ['geolosys:hematite_ore_sample'],
  'modern_industrialization:raw_limonite': ['geolosys:limonite_ore_sample'],
  'modern_industrialization:raw_malachite': ['geolosys:malachite_ore_sample'],
  'modern_industrialization:raw_nether_gold': ['geolosys:nether_gold_ore_sample'],
  'modern_industrialization:raw_platinum': ['geolosys:platinum_ore_sample'],
  'modern_industrialization:raw_sphalerite': ['geolosys:sphalerite_ore_sample'],
  'modern_industrialization:raw_teallite': ['geolosys:teallite_ore_sample'],
  'modern_industrialization:raw_apatite': ['projectengineered:apatite_ore_sample'],
  'modern_industrialization:raw_barite': ['projectengineered:barite_ore_sample'],
  'modern_industrialization:raw_pentlandite': ['projectengineered:pentlandite_ore_sample'],
  'modern_industrialization:raw_pyrite': ['projectengineered:pyrite_ore_sample'],
  'modern_industrialization:salt_dust': ['projectengineered:salt_ore_sample'],
  'modern_industrialization:raw_stibnite': ['projectengineered:stibnite_ore_sample'],
  'modern_industrialization:sulfur_dust': ['projectengineered:sulfur_ore_sample'],
  'modern_industrialization:raw_tungsten': ['projectengineered:wolframite_ore_sample']
};

const VEIN_SILK_DROPS = {
  'geolosys:anthracite_coal_ore': 'minecraft:coal_ore',
  'geolosys:bituminous_coal_ore': 'minecraft:coal_ore',
  'geolosys:coal_ore': 'minecraft:coal_ore',
  'geolosys:deepslate_anthracite_coal_ore': 'minecraft:deepslate_coal_ore',
  'geolosys:deepslate_bituminous_coal_ore': 'minecraft:deepslate_coal_ore',
  'geolosys:deepslate_coal_ore': 'minecraft:deepslate_coal_ore',
  'geolosys:lignite_ore': 'modern_industrialization:lignite_coal_ore',
  'geolosys:deepslate_lignite_ore': 'modern_industrialization:deepslate_lignite_coal_ore',
  'geolosys:deepslate_gold_ore': 'minecraft:deepslate_gold_ore',
  'geolosys:gold_ore': 'minecraft:gold_ore'
};

const VEIN_NO_FORTUNE = ['geolosys:ancient_debris_ore'];

LootJS.lootTables(event => {
  blockTable(event, 'geolosys:peat').createPool(pool => pool.addEntry(LootEntry.of(Item.of('minecraft:dirt'))));

  Object.keys(VEIN_ORE_DROPS).forEach(drop =>
    VEIN_ORE_DROPS[drop].forEach(block =>
      oreLoot(event, block, drop, {
        silkDrop: VEIN_SILK_DROPS[block],
        fortune: VEIN_NO_FORTUNE.indexOf(block) < 0
      })
    )
  );

  Object.keys(VEIN_SAMPLE_DROPS).forEach(drop =>
    VEIN_SAMPLE_DROPS[drop].forEach(block => {
      blockTable(event, block).createPool(pool => pool.addEntry(LootEntry.of(Item.of(drop))));
    })
  );
});
