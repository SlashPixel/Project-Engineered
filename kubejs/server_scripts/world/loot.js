const MINECRAFT = [
  { table: 'minecraft:chests/village/village_snowy_house', replace: { 'minecraft:furnace': 'kubejs:decor_furnace' } },
  { table: 'minecraft:entities/iron_golem', replace: { 'minecraft:iron_ingot': 'geolosys:iron_cluster' } },
  { table: 'minecraft:blocks/glass', addWithoutSilkTouch: ['modern_industrialization:silica_dust'] }
];

const PAMHC2CROPS = [
  { table: 'pamhc2crops:blocks/frostgarden', replace: { 'pamhc2crops:cabbageitem': 'farmersdelight:cabbage_seeds' } },
  { table: 'pamhc2crops:blocks/shadedgarden', replace: { 'pamhc2crops:tomatoitem': 'farmersdelight:tomato_seeds' } },
  { table: 'pamhc2crops:blocks/soggygarden', replace: { 'pamhc2crops:riceitem': 'farmersdelight:rice' } },
  {
    table: 'pamhc2crops:blocks/tropicalgarden',
    replace: { 'pamhc2crops:coffeebeanitem': 'actuallyadditions:coffee_beans' }
  },
  {
    table: 'pamhc2crops:blocks/windygarden',
    replace: {
      'pamhc2crops:canolaitem': 'actuallyadditions:canola_seeds',
      'pamhc2crops:onionitem': 'farmersdelight:onion'
    }
  }
];

const FARMERSDELIGHT = [
  {
    table: 'farmersdelight:chests/fd_abandoned_mineshaft',
    remove: ['farmersdelight:cooking_pot', 'farmersdelight:skillet']
  },
  {
    table: 'farmersdelight:chests/fd_bastion_hoglin_stable',
    remove: ['farmersdelight:diamond_knife', 'farmersdelight:golden_knife']
  },
  {
    table: 'farmersdelight:chests/fd_village_butcher',
    remove: ['farmersdelight:flint_knife', 'farmersdelight:iron_knife'],
    replace: { 'farmersdelight:minced_beef': 'pamhc2foodcore:groundbeefitem' }
  },
  {
    table: 'farmersdelight:chests/fd_bastion_treasure',
    remove: ['farmersdelight:diamond_knife']
  },
  {
    table: 'farmersdelight:chests/fd_end_city_treasure',
    remove: ['farmersdelight:diamond_knife', 'farmersdelight:iron_knife']
  },
  {
    table: 'farmersdelight:chests/fd_ruined_portal',
    remove: ['farmersdelight:golden_knife']
  }
];

const ILLAGERINVASION = [
  { table: 'illagerinvasion:chests/labyrinth_map', remove: ['illagerinvasion:lost_candle'] },
  { table: 'illagerinvasion:entities/inquisitor', remove: ['illagerinvasion:platinum_chunk'] },
  { table: 'illagerinvasion:entities/inject/pillager', remove: ['illagerinvasion:platinum_chunk'] },
  { table: 'illagerinvasion:entities/inject/ravager', remove: ['illagerinvasion:platinum_chunk'] }
];

const FTBMATERIALS_DIMENSIONS = ['end', 'nether'];

const FTBMATERIALS_VEIN_ORES = ['ftbmaterials:antimony_nether_ore'];

const FTBMATERIALS_DROPS = {
  antimony: 'modern_industrialization:raw_antimony',
  bauxite: 'modern_industrialization:bauxite_dust',
  coal: 'minecraft:coal',
  lead: 'modern_industrialization:raw_lead',
  monazite: 'modern_industrialization:monazite_dust',
  nickel: 'modern_industrialization:raw_nickel',
  tin: 'modern_industrialization:raw_tin',
  tungsten: 'modern_industrialization:raw_tungsten',
  uranium: 'modern_industrialization:raw_uranium'
};

const KUBEJS_LIT_DROPS = {
  'kubejs:blocks/decor_blast_furnace_lit': 'kubejs:decor_blast_furnace',
  'kubejs:blocks/decor_furnace_lit': 'kubejs:decor_furnace',
  'kubejs:blocks/decor_smoker_lit': 'kubejs:decor_smoker'
};

const ARTIFACTS_EQUIPPED_MOBS = [
  'blaze',
  'bogged',
  'drowned',
  'enderman',
  'ghast',
  'husk',
  'piglin',
  'piglin_brute',
  'skeleton',
  'stray',
  'wither_skeleton',
  'zombie',
  'zombified_piglin'
];

ServerEvents.generateData('after_mods', event => {
  ARTIFACTS_EQUIPPED_MOBS.forEach(mob => event.json(`artifacts:loot_table/entity_equipment/${mob}`, {}));
});

LootJS.modifiers(event => {
  event.removeGlobalModifiers(/^artifacts:.*/);
  event.removeGlobalModifiers('relics:relic_loot');
  event.addTableModifier(/.*/).removeLoot('@artifacts');
  event.addTableModifier(/.*/).removeLoot('@relics');
});

EntityEvents.drops('illagerinvasion:marauder', event => {
  event.drops.removeIf(drop => String(drop.item.id) === 'illagerinvasion:platinum_infused_hatchet');
});

LootJS.lootTables(event => {
  [MINECRAFT, PAMHC2CROPS, FARMERSDELIGHT, ILLAGERINVASION].forEach(rules =>
    rules.forEach(rule => {
      const table = event.getLootTable(rule.table);

      (rule.remove || []).forEach(id => table.removeEntry(entry => String(entry.item.id) === id));

      Object.keys(rule.replace || {}).forEach(id =>
        table.modifyItemEntry(entry => {
          if (String(entry.item.id) === id) entry.item = Item.of(rule.replace[id]).item;
          return entry;
        })
      );

      (rule.addWithoutSilkTouch || []).forEach(id =>
        table.createPool(pool => {
          pool.when(conditions =>
            conditions.matchCustomCondition({ condition: 'minecraft:inverted', term: SILK_TOUCH })
          );
          pool.addEntry(LootEntry.of(Item.of(id)));
        })
      );
    })
  );

  FTBMATERIALS_DIMENSIONS.forEach(dimension =>
    Object.keys(FTBMATERIALS_DROPS).forEach(ore => {
      const block = `ftbmaterials:${ore}_${dimension}_ore`;
      if (FTBMATERIALS_VEIN_ORES.indexOf(block) >= 0) return;
      oreLoot(event, block, FTBMATERIALS_DROPS[ore]);
    })
  );

  Object.keys(KUBEJS_LIT_DROPS).forEach(id =>
    event.create(id, 'block').createPool(pool => {
      pool.when(conditions => conditions.survivesExplosion());
      pool.addEntry(LootEntry.of(Item.of(KUBEJS_LIT_DROPS[id])));
    })
  );
});
