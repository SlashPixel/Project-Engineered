const removed = JSON.parse(JsonIO.toString(JsonIO.read('kubejs/config/removed_content.json')));

ServerEvents.recipes(event => {
  Object.values(removed.mods).forEach(mod => mod.recipes.forEach(id => event.remove({ id })));
  event.remove({ id: /^immersiveengineering:arcfurnace\/raw_block_.+$/ });
  [
    'create:crushing',
    'create:milling',
    'create:splashing',
    'create:haunting',
    'create:pressing',
    'create:compacting',
    'create:cutting',
    'create:mechanical_crafting',
    'create:mixing',
    'create:filling',
    'create:deploying',
    'create:emptying',
    'create:item_application',
    'create:sandpaper_polishing',
    'create:sequenced_assembly',
    'farmersdelight:cooking',
    'farmersdelight:cutting'
  ].forEach(type => event.remove({ type }));
});
