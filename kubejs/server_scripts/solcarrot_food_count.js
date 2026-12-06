ServerEvents.loaded(() => {
  const BuiltInRegistries = Java.loadClass('net.minecraft.core.registries.BuiltInRegistries');
  const removedData = JSON.parse(JsonIO.toString(JsonIO.read('kubejs/config/removed_content.json')));
  const removedItems = [];
  Object.values(removedData.mods).forEach(mod => mod.items.forEach(id => removedItems.push(id)));

  const eligible = [];
  const removedFoods = [];
  const tooSmall = [];

  BuiltInRegistries.ITEM.forEach(item => {
    const id = String(BuiltInRegistries.ITEM.getKey(item));
    const food = item.getDefaultInstance().getFoodProperties(null);
    if (!food) return;
    const entry = { id: id, nutrition: food.nutrition(), saturation: food.saturation() };
    if (removedItems.indexOf(id) >= 0) removedFoods.push(entry);
    else if (food.nutrition() < 1) tooSmall.push(entry);
    else eligible.push(entry);
  });

  const byMod = {};
  eligible.forEach(entry => {
    const mod = entry.id.split(':')[0];
    byMod[mod] = (byMod[mod] || 0) + 1;
  });

  JsonIO.write('kubejs/exported/solcarrot_foods.json', {
    eligibleCount: eligible.length,
    byMod: byMod,
    removedFoods: removedFoods,
    tooSmall: tooSmall,
    eligible: eligible
  });
});
