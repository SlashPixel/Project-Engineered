// priority: -200
const GARDEN_DUMP_TYPES = ['arid', 'frost', 'shaded', 'soggy', 'tropical', 'windy'];

LootJS.lootTables(event => {
  const drops = {};

  GARDEN_DUMP_TYPES.forEach(type => {
    drops[type] = [];
    event.getLootTable('pamhc2crops:blocks/' + type + 'garden').removeEntry(entry => {
      drops[type].push(String(entry.item.id));
      return false;
    });
  });

  JsonIO.write('kubejs/exported/garden_loot.json', drops);
});
