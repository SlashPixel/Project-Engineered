// priority: 900
const SILK_TOUCH = {
  condition: 'minecraft:match_tool',
  predicate: {
    predicates: {
      'minecraft:enchantments': [{ enchantments: 'minecraft:silk_touch', levels: { min: 1 } }]
    }
  }
};

function blockTable(event, block) {
  const id = block.replace(':', ':blocks/');
  return event.hasLootTable(id) ? event.getLootTable(id).clear() : event.create(id, 'block');
}

function oreLoot(event, block, drop, options) {
  const o = options || {};
  blockTable(event, block).createPool(pool => {
    const mined = LootEntry.of(Item.of(drop));
    if (o.fortune !== false) mined.applyOreBonus('minecraft:fortune');
    pool.addEntry(
      LootEntry.alternative(
        LootEntry.of(Item.of(o.silkDrop || block)).when(conditions => conditions.matchCustomCondition(SILK_TOUCH)),
        mined.simulateExplosionDecay()
      )
    );
  });
}
