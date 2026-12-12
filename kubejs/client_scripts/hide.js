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

RecipeViewerEvents.removeEntries('fluid', event => {
  Object.values(removed.mods).forEach(mod =>
    (mod.fluids || []).forEach(id => {
      try {
        event.remove(id);
      } catch (e) {
        console.warn(`could not hide fluid ${id}: ${e}`);
      }
    })
  );
});

RecipeViewerEvents.removeEntries('fluid', event => {
  const unified = JSON.parse(JsonIO.toString(JsonIO.read('kubejs/config/fluid_unification.json')));
  Object.values(unified).forEach(others => others.forEach(id => event.remove(id)));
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

RecipeViewerEvents.removeRecipes(event => {
  removed.viewer_recipes.forEach(id => event.remove(id));
});
