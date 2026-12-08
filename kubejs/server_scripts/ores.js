const CUSTOM_ORES = JSON.parse(JsonIO.toString(JsonIO.read('kubejs/config/custom_ores.json'))).ores;

function oreBlockId(ore) {
  return `${ore.host === 'deepslate' ? 'deepslate_' : ''}${ore.id}_ore`;
}

ServerEvents.tags('block', event => {
  CUSTOM_ORES.forEach(ore => {
    event.add('c:ores', `kubejs:${oreBlockId(ore)}`);
    event.add(`c:ores/${ore.id}`, `kubejs:${oreBlockId(ore)}`);
    event.add(`c:ores_in_ground/${ore.host}`, `kubejs:${oreBlockId(ore)}`);
  });
});

ServerEvents.tags('item', event => {
  CUSTOM_ORES.forEach(ore => {
    event.add('c:ores', `kubejs:${oreBlockId(ore)}`);
    event.add(`c:ores/${ore.id}`, `kubejs:${oreBlockId(ore)}`);
    event.add(`c:raw_materials/${ore.id}`, `kubejs:raw_${ore.id}`);
  });
});

LootJS.lootTables(event => {
  CUSTOM_ORES.forEach(ore => {
    const block = `kubejs:${oreBlockId(ore)}`;
    const id = `kubejs:blocks/${oreBlockId(ore)}`;
    const table = event.hasLootTable(id) ? event.getLootTable(id).clear() : event.create(id, 'block');

    table.createPool(pool => {
      pool.addEntry(
        LootEntry.alternative(
          LootEntry.of(Item.of(block)).when(conditions => conditions.matchCustomCondition(SILK_TOUCH)),
          LootEntry.of(Item.of(`kubejs:raw_${ore.id}`))
            .applyOreBonus('minecraft:fortune')
            .simulateExplosionDecay()
        )
      );
    });
  });
});
