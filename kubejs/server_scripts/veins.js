const VEIN_ORE_BLOCKS = [
  ['magnetite_ore', 'magnetite', 'stone'],
  ['deepslate_magnetite_ore', 'magnetite', 'deepslate'],
  ['chalcopyrite_ore', 'chalcopyrite', 'stone'],
  ['deepslate_chalcopyrite_ore', 'chalcopyrite', 'deepslate'],
  ['pentlandite_ore', 'pentlandite', 'stone'],
  ['deepslate_pentlandite_ore', 'pentlandite', 'deepslate'],
  ['pyrite_ore', 'pyrite', 'stone'],
  ['deepslate_pyrite_ore', 'pyrite', 'deepslate'],
  ['graphite_ore', 'graphite', 'stone'],
  ['deepslate_graphite_ore', 'graphite', 'deepslate'],
  ['barite_ore', 'barite', 'netherrack'],
  ['cobaltite_ore', 'cobaltite', 'netherrack'],
  ['realgar_ore', 'realgar', 'netherrack'],
  ['nether_pyrite_ore', 'pyrite', 'netherrack']
];

const VEIN_RAW_ITEMS = [
  'magnetite',
  'chalcopyrite',
  'pentlandite',
  'pyrite',
  'barite',
  'cobaltite',
  'realgar',
  'hematite',
  'limonite',
  'malachite',
  'azurite',
  'cassiterite',
  'teallite',
  'galena',
  'sphalerite',
  'bauxite',
  'autunite',
  'stibnite',
  'nether_gold',
  'ancient_debris'
];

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

ServerEvents.tags('block', event => {
  VEIN_ORE_BLOCKS.forEach(row => {
    const id = `projectengineered:${row[0]}`;
    event.add('c:ores', id);
    event.add(`c:ores/${row[1]}`, id);
    event.add(`c:ores_in_ground/${row[2]}`, id);
    event.add('minecraft:mineable/pickaxe', id);
    event.add('minecraft:needs_stone_tool', id);
  });
  event.add('projectengineered:vein_nether_replaceable', VEIN_NETHER_ROCK);
  event.add('geolosys:supports_sample', VEIN_NETHER_ROCK);
});

ServerEvents.tags('item', event => {
  VEIN_ORE_BLOCKS.forEach(row => {
    event.add('c:ores', `projectengineered:${row[0]}`);
    event.add(`c:ores/${row[1]}`, `projectengineered:${row[0]}`);
  });
  VEIN_RAW_ITEMS.forEach(name => {
    event.add('c:raw_materials', `projectengineered:raw_${name}`);
    event.add(`c:raw_materials/${name}`, `projectengineered:raw_${name}`);
  });
});

const VEIN_ORE_DROPS = {
  'projectengineered:raw_stibnite': ['ftbmaterials:antimony_nether_ore'],
  'modern_industrialization:raw_tungsten': ['ftbmaterials:tungsten_deepslate_ore', 'ftbmaterials:tungsten_stone_ore'],
  'projectengineered:raw_ancient_debris': ['geolosys:ancient_debris_ore'],
  'projectengineered:raw_autunite': ['geolosys:autunite_ore', 'geolosys:deepslate_autunite_ore'],
  'projectengineered:raw_azurite': ['geolosys:azurite_ore', 'geolosys:deepslate_azurite_ore'],
  'projectengineered:raw_bauxite': ['geolosys:bauxite_ore', 'geolosys:deepslate_bauxite_ore'],
  'projectengineered:raw_cassiterite': ['geolosys:cassiterite_ore', 'geolosys:deepslate_cassiterite_ore'],
  'projectengineered:raw_galena': ['geolosys:deepslate_galena_ore', 'geolosys:galena_ore'],
  'minecraft:raw_gold': ['geolosys:deepslate_gold_ore', 'geolosys:gold_ore'],
  'projectengineered:raw_hematite': ['geolosys:deepslate_hematite_ore', 'geolosys:hematite_ore'],
  'projectengineered:raw_limonite': ['geolosys:deepslate_limonite_ore', 'geolosys:limonite_ore'],
  'projectengineered:raw_malachite': ['geolosys:deepslate_malachite_ore', 'geolosys:malachite_ore'],
  'ftbmaterials:platinum_raw_ore': ['geolosys:deepslate_platinum_ore', 'geolosys:platinum_ore'],
  'projectengineered:raw_sphalerite': ['geolosys:deepslate_sphalerite_ore', 'geolosys:sphalerite_ore'],
  'projectengineered:raw_teallite': ['geolosys:deepslate_teallite_ore', 'geolosys:teallite_ore'],
  'projectengineered:raw_nether_gold': ['geolosys:nether_gold_ore'],
  'projectengineered:raw_barite': ['projectengineered:barite_ore'],
  'projectengineered:raw_chalcopyrite': [
    'projectengineered:chalcopyrite_ore',
    'projectengineered:deepslate_chalcopyrite_ore'
  ],
  'projectengineered:raw_cobaltite': ['projectengineered:cobaltite_ore'],
  'ftbmaterials:graphite_dust': ['projectengineered:deepslate_graphite_ore', 'projectengineered:graphite_ore'],
  'projectengineered:raw_magnetite': ['projectengineered:deepslate_magnetite_ore', 'projectengineered:magnetite_ore'],
  'projectengineered:raw_pentlandite': [
    'projectengineered:deepslate_pentlandite_ore',
    'projectengineered:pentlandite_ore'
  ],
  'projectengineered:raw_pyrite': [
    'projectengineered:deepslate_pyrite_ore',
    'projectengineered:nether_pyrite_ore',
    'projectengineered:pyrite_ore'
  ],
  'projectengineered:raw_realgar': ['projectengineered:realgar_ore']
};

const VEIN_SAMPLE_DROPS = {
  'projectengineered:raw_ancient_debris': ['geolosys:ancient_debris_ore_sample'],
  'projectengineered:raw_autunite': ['geolosys:autunite_ore_sample'],
  'projectengineered:raw_azurite': ['geolosys:azurite_ore_sample'],
  'projectengineered:raw_bauxite': ['geolosys:bauxite_ore_sample'],
  'projectengineered:raw_cassiterite': ['geolosys:cassiterite_ore_sample'],
  'projectengineered:raw_galena': ['geolosys:galena_ore_sample'],
  'minecraft:raw_gold': ['geolosys:gold_ore_sample'],
  'projectengineered:raw_hematite': ['geolosys:hematite_ore_sample'],
  'projectengineered:raw_limonite': ['geolosys:limonite_ore_sample'],
  'projectengineered:raw_malachite': ['geolosys:malachite_ore_sample'],
  'projectengineered:raw_nether_gold': ['geolosys:nether_gold_ore_sample'],
  'ftbmaterials:platinum_raw_ore': ['geolosys:platinum_ore_sample'],
  'projectengineered:raw_sphalerite': ['geolosys:sphalerite_ore_sample'],
  'projectengineered:raw_teallite': ['geolosys:teallite_ore_sample'],
  'ftbmaterials:apatite_gem': ['projectengineered:apatite_ore_sample'],
  'projectengineered:raw_barite': ['projectengineered:barite_ore_sample'],
  'projectengineered:raw_pentlandite': ['projectengineered:pentlandite_ore_sample'],
  'projectengineered:raw_pyrite': ['projectengineered:pyrite_ore_sample'],
  'modern_industrialization:salt_dust': ['projectengineered:salt_ore_sample'],
  'projectengineered:raw_stibnite': ['projectengineered:stibnite_ore_sample'],
  'ftbmaterials:sulfur_gem': ['projectengineered:sulfur_ore_sample'],
  'modern_industrialization:raw_tungsten': ['projectengineered:wolframite_ore_sample']
};

const VEIN_SILK_DROPS = {
  'geolosys:deepslate_gold_ore': 'minecraft:deepslate_gold_ore',
  'geolosys:gold_ore': 'minecraft:gold_ore'
};

const VEIN_NO_FORTUNE = ['geolosys:ancient_debris_ore'];

function veinTable(event, block) {
  const id = block.replace(':', ':blocks/');
  return event.hasLootTable(id) ? event.getLootTable(id).clear() : event.create(id, 'block');
}

LootJS.lootTables(event => {
  Object.keys(VEIN_ORE_DROPS).forEach(drop =>
    VEIN_ORE_DROPS[drop].forEach(block => {
      veinTable(event, block).createPool(pool => {
        const mined = LootEntry.of(Item.of(drop));
        if (VEIN_NO_FORTUNE.indexOf(block) < 0) mined.applyOreBonus('minecraft:fortune');
        pool.addEntry(
          LootEntry.alternative(
            LootEntry.of(Item.of(VEIN_SILK_DROPS[block] || block)).when(conditions =>
              conditions.matchCustomCondition(SILK_TOUCH)
            ),
            mined.simulateExplosionDecay()
          )
        );
      });
    })
  );

  Object.keys(VEIN_SAMPLE_DROPS).forEach(drop =>
    VEIN_SAMPLE_DROPS[drop].forEach(block => {
      veinTable(event, block).createPool(pool => pool.addEntry(LootEntry.of(Item.of(drop))));
    })
  );
});
