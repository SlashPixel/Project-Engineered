const REMOVE_ORES_ACTUALLYADDITIONS = ['ore_black_quartz'];

const REMOVE_ORES_ADV_ROCKETRY = ['aluminum_ore', 'dilithium_ore', 'iridium_ore', 'tin_ore', 'titanium_ore'];

const REMOVE_ORES_CREATE = ['zinc_ore'];

const REMOVE_ORES_IMMERSIVEENGINEERING = ['bauxite', 'deep_nickel', 'lead', 'nickel', 'silver', 'uranium'];

const REMOVE_ORES_MEKANISM = [
  'ore_fluorite_buried',
  'ore_fluorite_normal',
  'ore_lead_normal',
  'ore_osmium_middle',
  'ore_osmium_small',
  'ore_osmium_upper',
  'ore_tin_large',
  'ore_tin_small',
  'ore_uranium_buried',
  'ore_uranium_small',
  'salt'
];

const REMOVE_ORES_MINECRAFT = [
  'ore_coal_lower',
  'ore_coal_upper',
  'ore_copper',
  'ore_copper_large',
  'ore_diamond',
  'ore_diamond_buried',
  'ore_diamond_large',
  'ore_diamond_medium',
  'ore_emerald',
  'ore_gold',
  'ore_gold_extra',
  'ore_gold_lower',
  'ore_iron_middle',
  'ore_iron_small',
  'ore_iron_upper',
  'ore_lapis',
  'ore_lapis_buried',
  'ore_redstone',
  'ore_redstone_lower'
];

const REMOVE_ORES_MODERN_INDUSTRIALIZATION = [
  'deepslate_ore_generator_antimony',
  'deepslate_ore_generator_bauxite',
  'deepslate_ore_generator_lead',
  'deepslate_ore_generator_lignite_coal',
  'deepslate_ore_generator_monazite',
  'deepslate_ore_generator_nickel',
  'deepslate_ore_generator_salt',
  'deepslate_ore_generator_tin',
  'deepslate_ore_generator_tungsten',
  'deepslate_ore_generator_uranium',
  'ore_generator_antimony',
  'ore_generator_bauxite',
  'ore_generator_lead',
  'ore_generator_lignite_coal',
  'ore_generator_monazite',
  'ore_generator_nickel',
  'ore_generator_salt',
  'ore_generator_tin',
  'ore_generator_tungsten',
  'ore_generator_uranium'
];

const REMOVE_ORES_NUCLEARCRAFT = [
  'boron_placed_large',
  'boron_placed_small',
  'lead_placed_large',
  'lead_placed_small',
  'lithium_placed_large',
  'lithium_placed_small',
  'magnesium_placed_large',
  'magnesium_placed_small',
  'thorium_placed_large',
  'thorium_placed_small',
  'tin_placed_large',
  'tin_placed_small',
  'uranium_placed_large',
  'uranium_placed_small'
];

const REMOVE_ORES_ORITECH = ['ore_nickel', 'ore_platinum', 'uranium_patch'];

const REMOVE_ORES_REPLICATION = ['replica_ore_deepslate'];

const REMOVE_ORES_RFTOOLSBASE = ['dimshard_dimensions', 'dimshard_overworld'];

const REMOVE_ORES_TERRALITH = ['cave/fungal/ore_coal_extra'];

const REMOVE_ORES_BY_NAMESPACE = {
  actuallyadditions: REMOVE_ORES_ACTUALLYADDITIONS,
  adv_rocketry: REMOVE_ORES_ADV_ROCKETRY,
  create: REMOVE_ORES_CREATE,
  immersiveengineering: REMOVE_ORES_IMMERSIVEENGINEERING,
  mekanism: REMOVE_ORES_MEKANISM,
  minecraft: REMOVE_ORES_MINECRAFT,
  modern_industrialization: REMOVE_ORES_MODERN_INDUSTRIALIZATION,
  nuclearcraftneohaul: REMOVE_ORES_NUCLEARCRAFT,
  oritech: REMOVE_ORES_ORITECH,
  replication: REMOVE_ORES_REPLICATION,
  rftoolsbase: REMOVE_ORES_RFTOOLSBASE,
  terralith: REMOVE_ORES_TERRALITH
};

const REMOVE_ORES_BIOMES = {
  overworld: '#minecraft:is_overworld',
  extra: [
    'nuclearcraftneohaul:nuclear_wasteland',
    'terralith:deep_warm_ocean',
    'terralith:skylands_autumn',
    'terralith:skylands_spring',
    'terralith:skylands_summer',
    'terralith:skylands_winter'
  ]
};

const REMOVE_ORES_FEATURES = [];

Object.keys(REMOVE_ORES_BY_NAMESPACE).forEach(namespace =>
  REMOVE_ORES_BY_NAMESPACE[namespace].forEach(path => REMOVE_ORES_FEATURES.push(namespace + ':' + path))
);

ServerEvents.generateData('after_mods', event => {
  Object.keys(REMOVE_ORES_BIOMES).forEach(group =>
    event.json('pe:neoforge/biome_modifier/remove_foreign_ores_' + group, {
      type: 'neoforge:remove_features',
      biomes: REMOVE_ORES_BIOMES[group],
      features: REMOVE_ORES_FEATURES
    })
  );
});

ServerEvents.tags('worldgen/biome', event => {
  event.removeAll('ae2:has_meteorites');
  event.add('ae2:has_meteorites', ['adv_rocketry:moon', 'adv_rocketry:moondark']);
});

// Limestone blobs (like vanilla granite/diorite) so tier 0 doesn't depend on Create's rare striated layers.
const LIMESTONE_BLOBS = { size: 48, count: 3, minY: 32, maxY: 112 };

ServerEvents.generateData('after_mods', event => {
  event.json('pe:worldgen/configured_feature/limestone_blob', {
    type: 'minecraft:ore',
    config: {
      size: LIMESTONE_BLOBS.size,
      discard_chance_on_air_exposure: 0,
      targets: [
        {
          target: { predicate_type: 'minecraft:tag_match', tag: 'minecraft:stone_ore_replaceables' },
          state: { Name: 'create:limestone' }
        }
      ]
    }
  });

  event.json('pe:worldgen/placed_feature/limestone_blob', {
    feature: 'pe:limestone_blob',
    placement: [
      { type: 'minecraft:count', count: LIMESTONE_BLOBS.count },
      { type: 'minecraft:in_square' },
      {
        type: 'minecraft:height_range',
        height: {
          type: 'minecraft:uniform',
          min_inclusive: { absolute: LIMESTONE_BLOBS.minY },
          max_inclusive: { absolute: LIMESTONE_BLOBS.maxY }
        }
      },
      { type: 'minecraft:biome' }
    ]
  });

  event.json('pe:neoforge/biome_modifier/add_limestone_blob', {
    type: 'neoforge:add_features',
    biomes: '#minecraft:is_overworld',
    features: 'pe:limestone_blob',
    step: 'underground_ores'
  });
});
