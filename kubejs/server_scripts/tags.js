const C_BLOCK_TAGS = [
  { tag: 'c:ores_in_ground/end_stone', values: ['#c:ores_in_ground/end', 'rftoolsbase:dimensionalshard_end'] },
  { tag: 'c:ores_in_ground/netherrack', values: ['#c:ores_in_ground/nether', 'rftoolsbase:dimensionalshard_nether'] }
];

const C_ITEM_TAGS = [
  { tag: 'c:carbs/rice', values: ['farmersdelight:rice'] },
  { tag: 'c:crops', values: ['#c:crops/linseed', '#c:crops/wild_flax'] },
  { tag: 'c:crops/coffee', values: ['actuallyadditions:coffee_beans'] },
  { tag: 'c:crops/coffeebean', values: ['actuallyadditions:coffee_beans'] },
  {
    tag: 'c:crops/flax',
    values: ['actuallyadditions:flax_seeds'],
    remove: ['pamhc2crops:flaxitem', 'supplementaries:flax']
  },
  { tag: 'c:crops/linseed', values: ['pamhc2crops:flaxitem'] },
  { tag: 'c:crops/rice', values: ['farmersdelight:rice'] },
  { tag: 'c:crops/wild_flax', values: ['supplementaries:flax'] },
  { tag: 'c:dough', values: ['create:dough'] },
  { tag: 'c:dusts/flour', values: ['create:wheat_flour'] },
  { tag: 'c:fishes', values: ['#c:foods/raw_fish'] },
  { tag: 'c:flour', values: ['create:wheat_flour'] },
  {
    tag: 'c:flour_plants',
    replace: true,
    values: [
      '#c:flour_plants/amaranth',
      '#c:flour_plants/barley',
      '#c:flour_plants/corn',
      '#c:flour_plants/millet',
      '#c:flour_plants/oat',
      '#c:flour_plants/quinoa',
      '#c:flour_plants/rice',
      '#c:flour_plants/rye',
      '#c:flour_plants/wheat'
    ]
  },
  { tag: 'c:flour_plants/rice', values: ['farmersdelight:rice'] },
  { tag: 'c:grain/rice', values: ['farmersdelight:rice'] },
  { tag: 'c:ingots/steel', remove: ['oritech:biosteel_ingot'] },
  { tag: 'c:leafyvegetables/cabbage', values: ['farmersdelight:cabbage'] },
  { tag: 'c:onions/onion', values: ['farmersdelight:onion'] },
  { tag: 'c:ores_in_ground/end_stone', values: ['#c:ores_in_ground/end', 'rftoolsbase:dimensionalshard_end'] },
  { tag: 'c:ores_in_ground/netherrack', values: ['#c:ores_in_ground/nether', 'rftoolsbase:dimensionalshard_nether'] },
  { tag: 'c:paper_plants/rice', values: ['farmersdelight:rice'] },
  { tag: 'c:protein/rice', values: ['farmersdelight:rice'] },
  { tag: 'c:raw_materials/iron', remove: ['geolosys:iron_cluster'] },
  { tag: 'c:rootvegetables/onion', values: ['farmersdelight:onion'] },
  { tag: 'c:salad_ingredients/cabbage', values: ['farmersdelight:cabbage'] },
  { tag: 'c:salad_ingredients/tomato', values: ['farmersdelight:tomato'] },
  { tag: 'c:seeds', values: ['#c:seeds/linseed', '#c:seeds/wild_flax'] },
  { tag: 'c:seeds/cabbage', values: ['farmersdelight:cabbage_seeds'] },
  { tag: 'c:seeds/coffeebean', values: ['actuallyadditions:coffee_beans'], remove: ['pamhc2crops:coffeebeanseeditem'] },
  { tag: 'c:seeds/flax', remove: ['pamhc2crops:flaxseeditem', 'supplementaries:flax_seeds'] },
  { tag: 'c:seeds/linseed', values: ['pamhc2crops:flaxseeditem'] },
  { tag: 'c:seeds/onion', values: ['farmersdelight:onion'], remove: ['pamhc2crops:onionseeditem'] },
  { tag: 'c:seeds/rice', values: ['farmersdelight:rice'], remove: ['pamhc2crops:riceseeditem'] },
  { tag: 'c:seeds/tomato', values: ['farmersdelight:tomato_seeds'] },
  { tag: 'c:seeds/wild_flax', values: ['supplementaries:flax_seeds'] },
  { tag: 'c:vegetables/cabbage', values: ['farmersdelight:cabbage'] },
  { tag: 'c:vegetables/onion', values: ['farmersdelight:onion'] },
  { tag: 'c:vegetables/tomato', values: ['farmersdelight:tomato'] },
  { tag: 'c:vinegar_ingredients/rice', values: ['farmersdelight:rice'] },
  { tag: 'c:vinegar_ingredients/tomato', values: ['farmersdelight:tomato'] }
];

const CREATE_BLOCK_TAGS = [
  { tag: 'create:fan_processing_catalysts/blasting', replace: true },
  { tag: 'create:fan_processing_catalysts/smoking', replace: true }
];

const CREATE_FLUID_TAGS = [{ tag: 'create:fan_processing_catalysts/blasting', replace: true }];

const C_FLUID_TAGS = [
  {
    tag: 'c:plantoil',
    values: ['modern_industrialization:plant_oil'],
    remove: ['horsepowered:seed_oil', 'horsepowered:flowing_seed_oil', 'pneumaticcraft:vegetable_oil']
  },
  { tag: 'c:crude_oil', values: ['oritech:still_oil'] },
  { tag: 'c:helium_3', values: ['adv_rocketry:helium3', 'adv_rocketry:flowing_helium3'] },
  { tag: 'c:seed_oil', values: ['horsepowered:seed_oil', 'horsepowered:flowing_seed_oil'] },
  { tag: 'c:vegetable_oil', values: ['pneumaticcraft:vegetable_oil'] },
  { tag: 'c:diesel', remove: ['immersivepetroleum:diesel_sulfur'] },
  { tag: 'c:biodiesel', remove: ['pneumaticcraft:biodiesel', 'immersiveengineering:biodiesel'] },
  { tag: 'c:high_power_biodiesel', remove: ['immersiveengineering:high_power_biodiesel'] }
];

const STONE_TIER_ORES = ['#c:ores/copper', '#c:ores/iron', '#c:ores/tin'];

const MINECRAFT_BLOCK_TAGS = [
  { tag: 'minecraft:needs_stone_tool', values: STONE_TIER_ORES },
  { tag: 'minecraft:needs_iron_tool', remove: STONE_TIER_ORES },
  { tag: 'minecraft:needs_diamond_tool', remove: STONE_TIER_ORES }
];

const MINECRAFT_ITEM_TAGS = [
  {
    tag: 'minecraft:chicken_food',
    values: ['actuallyadditions:canola_seeds', 'actuallyadditions:coffee_beans', 'farmersdelight:onion'],
    remove: ['pamhc2crops:coffeebeanseeditem', 'pamhc2crops:onionseeditem', 'pamhc2crops:riceseeditem']
  },
  { tag: 'minecraft:cow_food', values: ['farmersdelight:rice'] },
  {
    tag: 'minecraft:parrot_food',
    values: ['actuallyadditions:canola_seeds', 'actuallyadditions:coffee_beans', 'farmersdelight:onion'],
    remove: ['pamhc2crops:coffeebeanseeditem', 'pamhc2crops:onionseeditem', 'pamhc2crops:riceseeditem']
  },
  { tag: 'minecraft:pig_food', values: ['farmersdelight:onion'] },
  {
    tag: 'minecraft:rabbit_food',
    values: [
      'pamhc2crops:blackberryitem',
      'pamhc2crops:blueberryitem',
      'pamhc2crops:cactusfruititem',
      'pamhc2crops:candleberryitem',
      'pamhc2crops:cantaloupeitem',
      'pamhc2crops:cranberryitem',
      'pamhc2crops:elderberryitem',
      'pamhc2crops:grapeitem',
      'pamhc2crops:greengrapeitem',
      'pamhc2crops:huckleberryitem',
      'pamhc2crops:juniperberryitem',
      'pamhc2crops:kiwiitem',
      'minecraft:melon_slice',
      'pamhc2crops:mulberryitem',
      'pamhc2crops:pineappleitem',
      'pamhc2crops:raspberryitem',
      'pamhc2crops:spiceleafitem',
      'pamhc2crops:strawberryitem',
      'minecraft:sweet_berries',
      'minecraft:glow_berries',
      'pamhc2crops:chiaitem',
      'pamhc2crops:cloudberryitem',
      'pamhc2crops:wolfberryitem',
      'pamhc2crops:guaranaitem',
      'pamhc2crops:alfalfaitem'
    ]
  },
  { tag: 'minecraft:sheep_food', values: ['farmersdelight:rice'] },
  {
    tag: 'minecraft:villager_plantable_seeds',
    values: [
      'actuallyadditions:canola',
      'actuallyadditions:canola_seeds',
      'actuallyadditions:coffee_beans',
      'farmersdelight:cabbage',
      'farmersdelight:rice',
      'farmersdelight:tomato'
    ],
    remove: ['pamhc2crops:coffeebeanseeditem', 'pamhc2crops:onionseeditem', 'pamhc2crops:riceseeditem']
  },
  { tag: 'minecraft:trim_materials', remove: ['illagerinvasion:platinum_sheet'] }
];

const SG_KNIVES = ['silentgear:knife', 'silentgear:dagger', 'silentgear:crude_knife'];

const KNIFE_ITEM_TAGS = [
  { tag: 'farmersdelight:tools/knives', values: SG_KNIVES },
  { tag: 'cookingforblockheads:utensils', values: SG_KNIVES }
];

const FOOD_ITEM_TAGS = [
  { tag: 'c:bread', values: ['pneumaticcraft:sourdough_bread'] },
  { tag: 'c:chocolatebar', values: ['pamhc2foodcore:chocolatebaritem'] },
  { tag: 'c:drinks/milk', values: ['pamhc2foodcore:freshmilkitem'] },
  { tag: 'c:foods/raw_beef', values: ['pamhc2foodcore:groundbeefitem'], remove: ['farmersdelight:minced_beef'] },
  { tag: 'c:groundmeats/groundbeef', values: ['pamhc2foodcore:groundbeefitem'] },
  { tag: 'c:marshmallow', values: ['pamhc2foodcore:marshmellowsitem', 'nuclearcraftneohaul:marshmallow'] },
  { tag: 'c:milk', values: ['farmersdelight:milk_bottle'] },
  { tag: 'c:pasta', values: ['farmersdelight:raw_pasta'] },
  { tag: 'c:salt', values: ['#c:dusts/salt'] },
  { tag: 'c:stock', values: ['farmersdelight:bone_broth'] }
];

const NUTRITIONAL_ITEM_TAGS = [
  {
    tag: 'nutritional:nutrient/fruit',
    values: [
      'actuallyadditions:coffee_beans',
      'pamhc2trees:apricotitem',
      'pamhc2trees:avocadoitem',
      'pamhc2trees:bananaitem',
      'pamhc2trees:cherryitem',
      'pamhc2trees:coconutitem',
      'pamhc2trees:dateitem',
      'pamhc2trees:dragonfruititem',
      'pamhc2trees:durianitem',
      'pamhc2trees:figitem',
      'pamhc2trees:gooseberryitem',
      'pamhc2trees:grapefruititem',
      'pamhc2trees:guavaitem',
      'pamhc2trees:jackfruititem',
      'pamhc2trees:lemonitem',
      'pamhc2trees:limeitem',
      'pamhc2trees:lycheeitem',
      'pamhc2trees:mangoitem',
      'pamhc2trees:oliveitem',
      'pamhc2trees:orangeitem',
      'pamhc2trees:papayaitem',
      'pamhc2trees:passionfruititem',
      'pamhc2trees:pawpawitem',
      'pamhc2trees:peachitem',
      'pamhc2trees:pearitem',
      'pamhc2trees:persimmonitem',
      'pamhc2trees:plumitem',
      'pamhc2trees:pomegranateitem',
      'pamhc2trees:rambutanitem',
      'pamhc2trees:soursopitem',
      'pamhc2trees:starfruititem',
      'pamhc2trees:tamarinditem'
    ],
    remove: ['pamhc2crops:tealeafitem']
  },
  {
    tag: 'nutritional:nutrient/grain',
    values: [
      'pamhc2trees:acornitem',
      'pamhc2trees:chestnutitem',
      'pamhc2trees:breadfruititem',
      'pamhc2trees:roastedacornitem',
      'pamhc2trees:roastedchestnutitem'
    ],
    remove: ['pamhc2foodcore:groundchickenitem']
  },
  {
    tag: 'nutritional:nutrient/protein',
    values: [
      'actuallyadditions:coffee_beans',
      'kubejs:salted_beef_strips',
      'kubejs:salted_chicken_strips',
      'kubejs:salted_fish_strips',
      'kubejs:salted_mutton_strips',
      'kubejs:salted_pork_strips',
      'kubejs:salted_rabbit_strips',
      'pamhc2trees:almonditem',
      'pamhc2trees:cashewitem',
      'pamhc2trees:hazelnutitem',
      'pamhc2trees:pecanitem',
      'pamhc2trees:pinenutitem',
      'pamhc2trees:pistachioitem',
      'pamhc2trees:walnutitem',
      'pamhc2trees:roastedalmonditem',
      'pamhc2trees:roastedcashewitem',
      'pamhc2trees:roastedhazelnutitem',
      'pamhc2trees:roastedpecanitem',
      'pamhc2trees:roastedpinenutitem',
      'pamhc2trees:roastedpistachioitem',
      'pamhc2trees:roastedwalnutitem'
    ],
    remove: [
      'pamhc2crops:waterchestnutitem',
      'pamhc2foodcore:butteritem',
      'pamhc2foodcore:creamitem',
      'pamhc2foodcore:yogurtitem',
      'pamhc2crops:bakedwaterchestnutitem'
    ]
  },
  {
    tag: 'nutritional:nutrient/vegetable',
    values: [
      'actuallyadditions:canola',
      'actuallyadditions:coffee_beans',
      'pamhc2crops:waterchestnutitem',
      'pamhc2crops:bakedwaterchestnutitem'
    ],
    remove: ['pamhc2foodcore:groundbeefitem', 'pamhc2foodcore:groundmuttonitem']
  }
];

function applyTag(event, entry) {
  if (entry.replace) event.removeAll(entry.tag);
  (entry.values || []).forEach(value => event.add(entry.tag, value));
  (entry.remove || []).forEach(value => event.remove(entry.tag, value));
}

ServerEvents.tags('block', event => {
  [C_BLOCK_TAGS, CREATE_BLOCK_TAGS, MINECRAFT_BLOCK_TAGS].forEach(tags =>
    tags.forEach(entry => applyTag(event, entry))
  );
});

ServerEvents.tags('fluid', event => {
  [CREATE_FLUID_TAGS, C_FLUID_TAGS].forEach(tags => tags.forEach(entry => applyTag(event, entry)));
});

ServerEvents.tags('item', event => {
  [C_ITEM_TAGS, MINECRAFT_ITEM_TAGS, KNIFE_ITEM_TAGS, FOOD_ITEM_TAGS, NUTRITIONAL_ITEM_TAGS].forEach(tags =>
    tags.forEach(entry => applyTag(event, entry))
  );

  const overrides = JSON.parse(JsonIO.toString(JsonIO.read('kubejs/config/nutrient_overrides.json')));
  ['dairy', 'fruit', 'grain', 'protein', 'vegetable'].forEach(group =>
    applyTag(event, {
      tag: 'nutritional:nutrient/' + group,
      values: overrides.add[group],
      remove: overrides.remove[group]
    })
  );
});

ServerEvents.tags('block', event => {
  event.add('snowrealmagic:plants', [
    '#regions_unexplored:grass',
    'regions_unexplored:ashen_grass',
    'regions_unexplored:barley',
    'regions_unexplored:short_dead_grass',
    'regions_unexplored:tall_dead_grass',
    'regions_unexplored:steppe_grass',
    'regions_unexplored:steppe_tall_grass',
    'regions_unexplored:steppe_shrub'
  ]);
  event.removeAll('sfm:anvil_disenchanting');
});

ServerEvents.tags('point_of_interest_type', event => {
  event.remove('minecraft:acquirable_job_site', [
    'immersiveengineering:craftingtable',
    'immersiveengineering:turntable',
    'immersiveengineering:circuit_table',
    'immersiveengineering:shaderbanner',
    'immersiveengineering:workbench',
    'ae2:fluix_researcher',
    'modern_industrialization:industrialist'
  ]);
});
