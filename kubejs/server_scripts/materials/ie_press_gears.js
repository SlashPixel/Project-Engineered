const IE_PRESS_GEARS = {
  chromium: { tag: 'c:ingots/chromium' },
  diamond: { tag: 'c:gems/diamond' },
  graphite: { tag: 'c:ingots/graphite' },
  iridium: { tag: 'c:ingots/iridium' },
  lumium: { tag: 'c:ingots/lumium' },
  netherite: { tag: 'c:ingots/netherite' },
  obsidian: { item: 'minecraft:obsidian' },
  plutonium: { tag: 'c:ingots/plutonium' },
  quartz: { tag: 'c:gems/quartz' },
  refined_glowstone: { tag: 'c:ingots/refined_glowstone' },
  silicon: { tag: 'c:ingots/silicon' }
};

ServerEvents.recipes(() => {
  Object.keys(IE_PRESS_GEARS).forEach(metal => {
    addRecipe(`metal_press/gear/${metal}`, {
      type: 'immersiveengineering:metal_press',
      energy: 2400,
      input: { basePredicate: IE_PRESS_GEARS[metal], count: 4 },
      mold: 'immersiveengineering:mold_gear',
      result: { basePredicate: { item: `modern_industrialization:${metal}_gear` }, count: 1 }
    });
  });
});
