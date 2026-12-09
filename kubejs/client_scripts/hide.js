const removed = JSON.parse(JsonIO.toString(JsonIO.read('kubejs/config/removed_content.json')));

RecipeViewerEvents.removeEntries('item', event => {
  Object.values(removed.mods).forEach(mod =>
    mod.items.forEach(id => {
      try {
        event.remove(id);
      } catch (e) {
        console.warn(`could not hide item ${id}: ${e}`);
      }
    })
  );
});

RecipeViewerEvents.removeCategories(event => {
  removed.categories.forEach(id => {
    try {
      event.remove(id);
    } catch (e) {
      console.warn(`could not hide category ${id}: ${e}`);
    }
  });
});
